const router = require('express').Router();
const controller = require('./user.controller');
const auth = require('../../middlewares/auth.middleware');
const role = require('../../middlewares/role.middleware');

router.post('/register', controller.register);
router.post('/login', controller.login);

router.get('/', auth, role('ADMIN'), controller.getAll);
router.get('/:id', auth, controller.getById);
router.patch('/:id/block', auth, controller.block);

module.exports = router;
