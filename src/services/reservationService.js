const { PrismaClient } =require('@prisma/client');
const prisma = new PrismaClient();

exports.createReservation = async (data) =>{
    const date = new Date(data.date);
    const userId = Number(data.userId);
    const timeBlockId = Number(data.timeBlockId);
    const conflict = await prisma.appointment.findFirst({
        where: {
            date: data.date,
            timeBlockId: data.timeBlockId
        }
    });
    if (conflict){
        throw new Error('El horario ya esta ocupado');
    };
    return prisma.appointment.create({
        data: {date, timeBlockId, userId}
    })
};
exports.getReservation = id => {
    return prisma.appointment.findUnique({
        where: {id: parseInt(id,10)}
    });
};
exports.updateReservation = async (id,data)=>{
    const reservationId = Number(id);
    const date = new Date(data.date);
    const timeBlockId = Number(data.timeBlockId);
    const conflict = await prisma.appointment.findFirst({
        where: {
            date,
            timeBlockId,
            id: {not:parseInt(id)}
        }
    });
    if(conflict){
        throw new Error('El horario solicitado ya esta ocupado');
    }
    return prisma.appointment.update({
        where: {id: reservationId},
        data:{
            date,
            timeBlockId
        }
    });
};
exports.deleteReservation = id=>{
    return prisma.appointment.delete({
        where: { id: parseInt(id,10)}
    });
};