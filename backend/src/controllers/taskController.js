import Task from "../models/Task.js"

export const createTask = async (req, res) => {
    try {
        const { title, description, status, priority, dueDate } = req.body

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task title is required"
            })
        }

        const task = await Task.create({
            title: title.trim(),
            description,
            status,
            priority,
            dueDate: dueDate || null,
            user: req.user._id
        })

        return res.status(201).json({
            success: true,
            message: "Task create successfully",
            task
        })
    } catch (error) {
        console.error("Create task error:", error)
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }

        return res.status(500).json({
            success: false,
            message: "Server error. Please try again later."
        })
    }
}
export const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            user: req.user._id
        }).sort({ createdAt: -1 })

        return res.status(200).json({
            success: true,
            total: tasks.length,
            tasks
        })
    } catch (error) {
        console.error("Get tasks error:", error)
        return res.status(500).json({
            success: false,
            message: "Server error. Please try again later."
        })
    }
}

export const updateTask = async (req, res) => {
    try {
        const { title, description, status, priority, dueDate } = req.body
        const { id } = req.params

        const task = await Task.findOne({
            _id: id,
            user: req.user._id
        })

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            })
        }

        if (title !== undefined) {
            if (typeof title !== "string" || !title.trim()) {
                return res.status(400).json({
                    success: false,
                    message: "Task title cannot be empty"
                })
            }
            task.title = title.trim()
        }

        if (description !== undefined) {
            task.description = description
        }

        if (status !== undefined) {
            task.status = status
        }

        if (priority !== undefined) {
            task.priority = priority
        }

        if (dueDate !== undefined) {
            task.dueDate = dueDate || null
        }

        await task.save()

        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            task

        })
    } catch (error) {
        console.error("Update task error:", error)

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            })
        }

        return res.status(500).json({
            success: false,
            message: "Server error. Please try again later."
        })
    }
}

export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params

        const task = await Task.findOne({
            _id: id,
            user: req.user._id,
        });

        if (!task) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            })
        }

        await task.deleteOne();

        return res.status(200).json({
            success: true,
            message: "Task deleted successfully"
        })
    } catch (error) {
        console.error("Delete task error:", error)

        return res.status(500).json({
            success: false,
            message: "Server error. Please try again later."
        })
    }
}