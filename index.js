const express = require("express")
const homeController = require("./controllers/homeControllers");
const check = require("./middleware/homeMiddleware");
const app = express()

app.use(
    "/home", check, homeController);

app.listen(5000, () => {
    console.log("Server Running")
})