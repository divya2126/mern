const mongoose = require("mongoose");
const express = require("express");
const cors = require ("cors");
const chief = express();
chief.use(express.json());


chief.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174"],
  methods: ["GET", "POST", "PUT", "DELETE"]
}));

mongoose.connect('mongodb+srv://divyabains:YPOLXLCtDhKKfBYS@mernstackpractice.xwpfyp3.mongodb.net/')

