//👉 Meaning:

// You are importing PrismaClient from the package @prisma/client

// 📌 What is PrismaClient?

// It is a class (like a blueprint)

// It contains all methods to interact with your database
const { PrismaClient} = require("@prisma/client");

//This object (prisma) is what you will actually use to talk to your database
const prisma = new PrismaClient();

module.exports = prisma;