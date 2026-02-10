const Waiter = require("express").Router()

const panTeam = require("./Pan.route")




Waiter.use("/panTeam",panTeam)



module.exports = Waiter;