const express = require("express")
const {register ,login} = require("../Controller/authController")
const route = express.Router()

//register
route.post("/register",register)

//login
route.post("/login",login)

// })

module.exports = route