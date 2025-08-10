require('dotenv').config()
const express = require('express')
const app = express()
const port=4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/twitter', (req, res )=> {
    res.send('hhhhh')
})

app.get('/youtube', (req, res)=>{
    res.send('<h1>hello</h1>')
})

app.get('/yoyo', (req,res)=>{
    res.send('YO YO Honey')
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})
