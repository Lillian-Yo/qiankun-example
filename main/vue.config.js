module.exports = {
  transpileDependencies: ['common'],
  chainWebpack: config => {
    config.plugin('html')
      .tap((args) => {
        args[0].title = 'qiankun-example'
        return args
      })
  },
  devServer: {
    proxy: {
      '/sub-vite-react/': {
        target: 'http://localhost:7766',
        changeOrigin: true,
        pathRewrite: { '^/sub-vite-react': '' }
      }
    }
  }
}
