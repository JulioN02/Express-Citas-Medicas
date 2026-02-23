const { createTimeBlocksService, listReservationService } = require('../services/adminService');
const createTimeBlocks = async(req,res)=>{
    if(req.user?.role !== 'ADMIN'){
        return res.status(403).json({error:'Acess Denied'});
    }
    const {startTime, endTime} = req.body;
    try {
        const newTimeBlock = await createTimeBlocksService(startTime, endTime);
        res.status(201).json(newTimeBlock);
    } catch (error) {
        console.error('CREATE TIME BLOCK ERROR:', error);
        return res.status(500).json({ error: error.message });
    }
}
const listReservations=async(req,res)=>{
    if(req.user?.role != 'ADMIN'){
        return res.status(403).json({error: 'Access denied'});
    }
    try {
        const reservations = await listReservationService();
        res.json(reservations);
    } catch (error) {
        console.error('LIST RESERVATIONS ERROR:', error);
        return res.status(500).json({ error: error.message });
    }
};
module.exports={createTimeBlocks, listReservations};