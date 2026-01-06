const prisma = require('../../config/db');

exports.create = (data) =>
    prisma.user.create({ data });

exports.findByEmail = (email) =>
    prisma.user.findUnique({ where: { email } });

exports.findById = (id) =>
    prisma.user.findUnique({ where: { id: Number(id) } });

exports.findAll = () =>
    prisma.user.findMany();

exports.block = (id) =>
    prisma.user.update({
        where: { id: Number(id) },
        data: { isActive: false }
    });
