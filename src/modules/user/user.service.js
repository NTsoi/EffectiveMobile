const repo = require('./user.repository');
const { hashPassword, comparePassword } = require('../../utils/hash');
const { signToken } = require('../../utils/jwt');
const { Role } = require('@prisma/client');

exports.register = async (data) => {
    const exists = await repo.findByEmail(data.email);
    if (exists) throw new Error('Email already exists');

    const password = await hashPassword(data.password);

    return repo.create({
        fullName: data.fullName,
        birthDate: new Date(data.birthDate),
        email: data.email,
        password
    });
};

exports.login = async ({ email, password }) => {
    const user = await repo.findByEmail(email);
    if (!user || !user.isActive) throw new Error('Unauthorized');

    const valid = await comparePassword(password, user.password);
    if (!valid) throw new Error('Unauthorized');

    return signToken({ id: user.id, role: user.role });
};

exports.getById = async (currentUser, id) => {
    if (currentUser.role !== 'ADMIN' && currentUser.id !== Number(id)) {
        throw new Error('Forbidden');
    }

    const user = await repo.findById(id);
    if (!user) throw new Error('Not found');

    delete user.password;
    return user;
};

exports.getAll = async () => {
    const users = await repo.findAll();
    return users.map(u => {
        delete u.password;
        return u;
    });
};

exports.block = async (currentUser, id) => {
    if (currentUser.role !== 'ADMIN' && currentUser.id !== Number(id)) {
        throw new Error('Forbidden');
    }
    await repo.block(id);
};
