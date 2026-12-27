
import TaskItem from "./TaskItem";

const TaskList = ({ tasks, onEdit, onDelete, onToggleStatus }) => {
    // Empty State
    if (!tasks.length) {
        return (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-12 text-center">
                <h3 className="font-semibold text-slate-700">
                    No tasks found
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                    Try changing your filters or create a new task.
                </p>
            </div>
        );
    }

    // Task List
    return (
        <div className="space-y-3">
            {tasks.map((task) => (
                <TaskItem
                    key={task._id || task.id}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onToggleStatus={onToggleStatus}
                    task={task}
                />
            ))}
        </div>
    );
};

export default TaskList;
