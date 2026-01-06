const service = require('./user.service');

exports.register = async (req, res, next) => {
    try {
        const user = await service.register(req.body);
        res.status(201).json(user);
    } catch (e) {
        next(e);
    }
};

exports.login = async (req, res, next) => {
    try {
        const token = await service.login(req.body);
        res.json({ token });
    } catch (e) {
        next(e);
    }
};

exports.getById = async (req, res, next) => {
    try {
        const user = await service.getById(req.user, req.params.id);
        res.json(user);
    } catch (e) {
        next(e);
    }
};

exports.getAll = async (req, res, next) => {
    try {
        const users = await service.getAll();
        res.json(users);
    } catch (e) {
        next(e);
    }
};

exports.block = async (req, res, next) => {
    try {
        await service.block(req.user, req.params.id);
        res.sendStatus(204);
    } catch (e) {
        next(e);
    }
};
