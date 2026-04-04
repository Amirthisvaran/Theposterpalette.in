const express = require("express")
const { createProxyMiddleware } = require("http-proxy-middleware")
const services = require("../configs/service")
const verifyToken = require("../middlewares/authMiddleware")

const gatewayRoute = express.Router()

services.forEach(({ route, target, auth }) => {
    if (!target) {
        console.warn(`No target defined for route: ${route}`)
        return;
    }

    const middlewares = []

    if (auth) {
        middlewares.push(verifyToken)
    }

    middlewares.push(
        createProxyMiddleware({
            target,
            changeOrigin: true,
            onError: (err, req, res) => {
                console.error(`Proxy error for ${route}:`, err.message)
                res.status(500).json({
                    success: false,
                    message: `Gateway error: ${route}`
                })
            },
        })
    )

    gatewayRoute.use(route, ...middlewares)
});

module.exports = gatewayRoute