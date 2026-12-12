
import TaskItem from "./TaskItem";

const TaskList = ({ tasks = [] }) => {
    // Empty State
    if (tasks.length === 0) {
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
                    task={task}
                />
            ))}
        </div>
    );
};

export default TaskList;
