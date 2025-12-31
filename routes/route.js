const express  = require('express')
const createTicket = require('../middlewares/createMiddleware')
const getAll = require('../middlewares/getAll')
const router  = express.Router()

router.get('/',(req,res)=>{
    return res.send('hello')
})

router.post('/ticket',createTicket)
router.get('/ticket',getAll)
module.exports  = router