
const mongoose = require('mongoose');
const Task = require('../models/Task');

// GET: Lấy danh sách và lọc công việc
exports.getTasks = async (req, res, next) => {
    try {
        const filter = {};

        if (req.query.status) {
            filter.status = req.query.status;
        }

        if (req.query.priority) {
            filter.priority = req.query.priority;
        }

        const tasks = await Task.find(filter).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: tasks.length,
            data: tasks
        });
    } catch (error) {
        next(error);
    }
};

// GET: Xem chi tiết
exports.getTaskById = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'ID không hợp lệ'
            });
        }

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy công việc'
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });
    } catch (error) {
        next(error);
    }
};

// POST: Thêm công việc
exports.createTask = async (req, res, next) => {
    try {
        const { title, description, dueDate, priority, status } = req.body;

        if (!title || !title.trim() || !dueDate) {
            return res.status(400).json({
                success: false,
                message: 'Tiêu đề và thời hạn là bắt buộc'
            });
        }

        const task = await Task.create({
            title,
            description,
            dueDate,
            priority,
            status
        });

        res.status(201).json({
            success: true,
            message: 'Thêm công việc thành công',
            data: task
        });
    } catch (error) {
        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        next(error);
    }
};

// PUT: Cập nhật công việc
exports.updateTask = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'ID không hợp lệ'
            });
        }

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy công việc'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Cập nhật công việc thành công',
            data: task
        });
    } catch (error) {
        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        next(error);
    }
};

// DELETE: Xóa công việc
exports.deleteTask = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: 'ID không hợp lệ'
            });
        }

        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                success: false,
                message: 'Không tìm thấy công việc'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Xóa công việc thành công'
        });
    } catch (error) {
        next(error);
    }
};
