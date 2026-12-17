const path = require('node:path');
const CopyPlugin = require('copy-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const { version } = require('./package.json');

module.exports = {
  entry: './src/index.js',
  devtool: 'source-map',
  output: {
    path: path.resolve(__dirname, 'docs'),
    filename: 'app-' + version + '.js',
    assetModuleFilename: '[name][ext]',
    clean: true,
    publicPath: './',
  },
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: { presets: [['@babel/preset-react', { runtime: 'classic' }]] },
        },
      },
      { test: /\.(png|jpe?g|gif)$/i, type: 'asset/resource' },
      {
        test: /\.less$/i,
        use: [
          MiniCssExtractPlugin.loader,
          { loader: 'css-loader', options: { modules: { localIdentName: '[hash:base64:4]', namedExport: false } } },
          { loader: 'postcss-loader', options: { postcssOptions: { plugins: ['autoprefixer'] } } },
          'less-loader',
        ],
      },
    ],
  },
  plugins: [
    new MiniCssExtractPlugin({ filename: 'css-' + version + '.css' }),
    new CopyPlugin({ patterns: [
      { from: './server/index.tmpl.html', to: 'index.html', transform: source =>
        source.toString().replaceAll('__APP_VERSION__', version) },
      './src/resource/music/music.mp3',
      './src/resource/css/loader.css',
      './src/resource/pwa/manifest.json',
      './src/resource/pwa/service-worker.js',
      { from: './src/resource/pwa/service-worker.js', to: 'sw.js' },
      './src/resource/pwa/icon-192.png',
      './src/resource/pwa/icon-512.png',
      './LICENSE',
    ] }),
  ],
  devServer: {
    port: 8080,
    host: 'localhost',
    static: false,
    headers: { 'Cache-Control': 'no-store' },
  },
};
