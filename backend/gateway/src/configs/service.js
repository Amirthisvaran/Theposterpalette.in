module.exports = [
    { route: "/auth", target: process.env.AUTH_SERVICE_URL, auth: false },
    { route: "/user", target: process.env.USER_SERVICE_URL, auth: false },
    { route: "/product", target: process.env.PRODUCT_SERVICE_URL, auth: false },
    { route: "/cart", target: process.env.CART_SERVICE_URL, auth: false },
    { route: "/order", target: process.env.ORDER_SERVICE_URL, auth: false }
]