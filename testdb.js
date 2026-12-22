import prisma from './config/db.js';

async function testConnection() {
    try {
        const employees = await prisma.emp.findMany();

        console.log("Database connected successfully!");
        console.log(employees);
    } catch (error) {
        console.log("Database connection failed:", error);
    } finally {
        await prisma.$disconnect();
    }
}

testConnection();