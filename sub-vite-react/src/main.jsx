import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { renderWithQiankun, qiankunWindow } from 'vite-plugin-qiankun/dist/helper';

let root = null;

function render(props = {}) {
  const { container } = props;
  const dom = container
    ? container.querySelector('#root')
    : document.getElementById('root');
  console.log(container, dom)
  if (!dom) {
    console.error('❌ 找不到挂载点');
    return;
  }

  if (!root) {
    root = createRoot(dom);
  }

  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

// ✅ 独立运行时直接渲染
if (!qiankunWindow.__POWERED_BY_QIANKUN__) {
  import('./index.css');
  render();
}

// ✅ 注册 qiankun 生命周期
renderWithQiankun({
  bootstrap() {
    console.log('✅ React 子应用 bootstrap');
  },
  async mount(props) {
    console.log('✅ React 子应用 mount', props);
    render(props);
  },
  unmount(props) {
    console.log('✅ React 子应用 unmount', props);
    if (root) {
      root.unmount();
      root = null;
    }

    // 清理 DOM
    const { container } = props;
    const dom = container
      ? container.querySelector('#root')
      : document.getElementById('root');

    if (dom) {
      dom.innerHTML = '';
    }
  },
  update(props) {
    console.log('🔄 React 子应用 update props', props);
    // 建议用 React Context 处理数据更新，不重新 render
  },
});

// Export for library build
export { render };
