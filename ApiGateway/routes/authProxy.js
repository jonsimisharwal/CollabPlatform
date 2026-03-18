const {createProxyMiddleware} = require('http-proxy-middleware');
const {AUTH_SERVICE}= require('../config/services');

module.exports= createProxyMiddleware({
    target: AUTH_SERVICE,
    changeOrigin: true,
    parseReqBody: false,
     pathRewrite: (path, req) => {
        console.log('Original path:', path);
        return '/api/auth' + path;  // ✅ /api/auth wapas add karo
    },
    on: {
        proxyReq: (proxyReq, req) => {
            console.log(`Proxying: ${req.method} ${req.url} → ${AUTH_SERVICE}`);
        },
        error: (err, req, res) => {
            console.log('Proxy error:', err.message);
        }
    }
   
});
