import React from 'react';
import { BrowserRouter as Router, Route, Switch, Link } from 'react-router-dom';
import logo from './logo.svg';
import './App.css';

function Home() {
  return (
    <div>
      <h2>首页</h2>
      <p>欢迎来到首页！</p>
    </div>
  );
}

function About() {
  return (
    <div>
      <h2>关于页面</h2>
      <p>这里是关于页面内容。</p>
    </div>
  );
}

function App() {
  // 兼容 qiankun 微前端和独立运行
  const basename = window.__POWERED_BY_QIANKUN__ ? '/sub-react' : '/';
  return (
    <Router basename={basename}>
      <div className="App">
        <header className="App-header">
          <img src={logo} className="App-logo" alt="logo" />
          <nav>
            <Link to="/" style={{ marginRight: 16, color: '#61dafb' }}>首页</Link>
            <Link to="/about" style={{ color: '#61dafb' }}>关于</Link>
          </nav>
          <Switch>
            <Route exact path="/" component={Home} />
            <Route path="/about" component={About} />
          </Switch>
        </header>
      </div>
    </Router>
  );
}

export default App;
