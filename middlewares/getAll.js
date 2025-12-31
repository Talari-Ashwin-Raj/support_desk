const prisma = require('../prisma/config')

async function getAll(req,res,next){
    const allTickets = await prisma.ticket.findMany({
    })
    return res.status(201).json({
       allTickets
    })
}

module.exports = getAll