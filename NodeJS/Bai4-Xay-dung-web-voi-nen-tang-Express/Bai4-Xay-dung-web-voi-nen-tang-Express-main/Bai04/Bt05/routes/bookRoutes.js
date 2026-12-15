
const express = require('express');
const router = express.Router();
const controller = require('../controllers/bookController');

router.get('/', controller.index);

router.get('/search', controller.search);

router.get('/add', controller.addForm);
router.post('/add', controller.add);

router.get('/edit/:id', controller.editForm);
router.post('/edit/:id', controller.update);

router.get('/:id', controller.detail);
router.post('/delete/:id', controller.delete);

module.exports = router;
