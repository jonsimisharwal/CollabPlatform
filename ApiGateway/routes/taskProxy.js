const {createProxyMiddleware} = require('http-proxy-middleware');
const { TASK_SERVICE}= require('../config/services');

module.exports = createProxyMiddleware({
    target:TASK_SERVICE,
    changeOrigin:true,
    pathRewrite:{
        "^/api/tasks":"/api/tasks",
        "^/api/incidents":"/api/incident"
    },

    onProxyReq : (proxyReq,req) =>{
        if(req.user){
            proxyReq.setHeader("x-user-id", req.user.id);
        }
    }
});