const {createProxyMiddleware}= require('http-proxy-middleware');
const { CHAT_SERVICE} = require('../config/services');

module.exports = createProxyMiddleware({
    target: CHAT_SERVICE,
    changeOrigin: true,
    ws:true // means websocket proxying
});