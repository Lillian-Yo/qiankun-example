import store from './store'

const microApps = [
  {
    name: 'sub-vue',
    entry: 'http://localhost:8081',
    activeRule: '/sub-vue'
  },
  {
    name: 'sub-react',
    entry: 'http://localhost:3000',
    activeRule: '/sub-react'
  },
  {
    name: 'sub-html',
    entry: 'http://localhost:8082',
    activeRule: '/sub-html'
  },
  {
    name: 'sub-vite-react',
    entry: 'http://localhost:7766',
    activeRule: '/sub-vite-react',
    cssIsolation: true
  }
]

const apps = microApps.map(item => {
  return {
    ...item,
    container: '#subapp-viewport', // 子应用挂载的div
    props: {
      routerBase: item.activeRule, // 下发基础路由
      getGlobalState: store.getGlobalState // 下发getGlobalState方法
    }
  }
})

export default apps
