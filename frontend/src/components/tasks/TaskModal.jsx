

import { useEffect, useState } from "react";
import { X } from "lucide-react";

const initialFormData = {
    title: "",
    description: "",
    status: "todo",
    priority: "medium",
    dueDate: ""
}

const TaskModal = ({ isOpen, onClose, onSubmit, loading, editingTask }) => {
    const [formData, setFormData] = useState(initialFormData)

    useEffect(() => {
        if (editingTask) {
            setFormData({
                title: editingTask.title || "",
                description: editingTask.description || "",
                status: editingTask.status || "todo",
                priority: editingTask.priority || "medium",
                dueDate: editingTask.dueDate
                    ? new Date(editingTask.dueDate).toISOString().split("T")[0]
                    : ""
            })
        } else {
            setFormData(initialFormData)
        }
    }, [editingTask, isOpen])


    if (!isOpen) return null

    const handleChange = (event) => {
        const { name, value } = event.target

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }))
    }

    const handleSubmit = async (event) => {
        event.preventDefault()

        if (!formData.title.trim()) {
            return
        }

        const success = await onSubmit(formData)

        if (success) {
            setFormData(initialFormData)
        }
    }

    const handleClose = () => {
        if (loading) return

        setFormData(initialFormData)
        onClose()
    }


    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-lg rounded-2xl bg-white shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-100 p-6">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">
                            Create New Task
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Add a new task to your workspace
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={handleClose}
                        disabled={loading}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5 p-6">
                    <div>
                        <label
                            htmlFor="title"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            Task Title <span className="text-red-500">*</span>
                        </label>

                        <input
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter task title"
                            required
                            className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="description"
                            className="mb-2 block text-sm font-medium text-slate-700"
                        >
                            Description
                        </label>

                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Enter task description"
                            rows={3}
                            className="w-full resize-none rounded-lg border border-slate-200 p-3 text-sm outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label
                                htmlFor="status"
                                className="mb-2 block text-sm font-medium text-slate-700">
                                Status
                            </label>

                            <select
                                id="status"
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-violet-500"
                            >
                                <option value="todo">To Do</option>
                                <option value="in-progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>

                        <div>
                            <label
                                htmlFor="priority"
                                className="mb-2 block text-sm font-medium text-slate-700">
                                Priority
                            </label>
                            <select
                                id="priority"
                                name="priority"
                                value={formData.priority}
                                onChange={handleChange}
                                className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none focus:border-violet-500">
                                <option value="low">Low</option>
                                <option value="medium">Medium</option>
                                <option value="high">High</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label
                            htmlFor="dueDate"
                            className="mb-2 block text-sm font-medium text-slate-700">
                            Due Date
                        </label>

                        <input
                            id="dueDate"
                            name="dueDate"
                            type="date"
                            value={formData.dueDate}
                            onChange={handleChange}
                            className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none focus:border-violet-500" />
                    </div>

                    <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                        <button
                            type="button"
                            onClick={handleClose}
                            disabled={loading}
                            className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50">
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading || !formData.title.trim()}
                            className="rounded-lg bg-violet-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60">
                            {loading ? "Processing..." : editingTask ? "Save Changes" : "Create Task"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
export default TaskModal