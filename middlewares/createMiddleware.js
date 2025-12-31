const prisma = require('../prisma/config')

async function createTicket(req,res,next){
    const {query} = req.body
    if (!query){
        return res.status(400).json({"err":"invalid input"})
    }
    const newTicket = await prisma.ticket.createOne({
        data:{
            query
        }
    })
    return res.status(201).json({
        response:"succesfully created",
        newTicket
    })
}

module.exports = createTicket