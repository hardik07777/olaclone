const dotenv = require('dotenv')
dotenv.config();
const express = require('express');
const cors = require('cors')
const app = express();

app.use(cors()); // abhi har jagah se allow karenge requests baad me jo domain pe site jaegi usssi domain ko dalenge





app.get('/',(req,res)=>{
  res.send('hello world');
});




module.exports = app;