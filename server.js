const express = require('express')
const UserRoutes  = require('./routes/route')
const app = express()

app.use(express.json())

app.use('/api',UserRoutes)

app.listen(3000,()=>{
    console.log('server started')
})