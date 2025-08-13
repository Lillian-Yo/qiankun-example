import Vue from 'vue'
import App from './App.vue'
import { registerMicroApps, start, setDefaultMountApp } from 'qiankun'
import microApps from './micro-app'
import 'nprogress/nprogress.css'
import microApp from '@micro-zoe/micro-app'

Vue.config.productionTip = false

microApp.start()

const instance = new Vue({
  render: h => h(App)
}).$mount('#app')

const styleMap = new Map()

// 定义loader方法，loading改变时，将变量赋值给App.vue的data中的isLoading
function loader (loading) {
  if (instance && instance.$children) {
    // instance.$children[0] 是App.vue，此时直接改动App.vue的isLoading
    instance.$children[0].isLoading = loading
  }
}

// 给子应用配置加上loader方法
const apps = microApps.map(item => {
  return {
    ...item,
    loader,
    experimentalStyleIsolation: true
  }
})

registerMicroApps(apps, {
  beforeLoad: app => {
    console.log('before load app.name====>>>>>', app.name)
    Array.from(document.getElementsByTagName('head')[0].children).filter(item => item.tagName === 'STYLE').forEach(element => {
      element.setAttribute('data-app', 'main')
    })
  },
  beforeMount: [
    app => {
      console.log('[LifeCycle] before mount %c%s', 'color: green;', app.name)
    }
  ],
  afterMount: [
    app => {
      console.log('[LifeCycle] after mount %c%s', 'color: green;', app.name)
      const appStyleList = []
      // 先拿到宿主元素
      const host = document.querySelector('#__qiankun_microapp_wrapper_for_sub_vite_react__')
      let qHead

      // strictStyleIsolation 时会有 shadowRoot
      if (host && host.shadowRoot) {
        qHead = host.shadowRoot.querySelector('qiankun-head')
        console.log(qHead)
      } else {
        console.warn('没有 shadowRoot，可能是关闭了 strictStyleIsolation 或是 closed 模式')
      }
      console.log('host', host)

      Array.from(document.getElementsByTagName('head')[0].children).filter(item => item.tagName === 'STYLE').forEach(element => {
        const attr = element.getAttribute('data-app')
        if (!attr) {
          element.setAttribute('data-app', app.name)
          appStyleList.push(element)
          qHead.appendChild(element)
        }
        if (attr !== 'main' && attr) {
          appStyleList.push(element)
          qHead.appendChild(element)
          element.remove()
        }
      })

      const styleList = styleMap.get(app.name)
      if (styleList) {
        styleList.forEach(s => {
          qHead.appendChild(s)
        })
      } else {
        styleMap.set(app.name, appStyleList)
      }
    }
  ],
  afterUnmount: [
    app => {
      console.log('[LifeCycle] after unmount %c%s', 'color: green;', app.name)
    }
  ]
})
setDefaultMountApp('/sub-vue')
start({
  sandbox: {
    // experimentalStyleIsolation: true
    strictStyleIsolation: true
  }
})
