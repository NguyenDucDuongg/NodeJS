
const express = require('express');
const router = express.Router();

const taskController = require('../controllers/taskController');

// Lấy danh sách công việc
router.get('/', taskController.getTasks);

// Xem chi tiết công việc
router.get('/:id', taskController.getTaskById);

// Thêm công việc
router.post('/', taskController.createTask);

// Cập nhật công việc
router.put('/:id', taskController.updateTask);

// Xóa công việc
router.delete('/:id', taskController.deleteTask);

module.exports = router;
