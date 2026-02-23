const { PrismaClient } =require('@prisma/client');
const prisma = new PrismaClient();
exports.getUserAppointments = async (userId) =>{
    try {
        const parsedUserId = Number(userId);
        const appointments = prisma.appointment.findMany({
            where: { userId: parsedUserId},
            include: { timeBlock: true}
        });
        return appointments;
    } catch (error) {
        throw new Error('Error al obtener el historial de citas');
    };
};