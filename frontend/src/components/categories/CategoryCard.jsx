
import {
    Folder,
    Pencil,
    Trash2,
} from "lucide-react";

const CategoryCard = ({ category, onEdit, onDelete }) => {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-start justify-between">
                <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{
                        backgroundColor: `${category.color}15`,
                        color: category.color,
                    }}
                >
                    <Folder size={23} />
                </div>

                <div className="flex items-center gap-1">
                    <button
                        onClick={() => onEdit(category)}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-violet-600"
                        aria-label="Edit category"
                    >
                        <Pencil size={16} />
                    </button>

                    <button
                        onClick={() => onDelete(category.id)}
                        className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                        aria-label="Delete category"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>

            <div className="mt-5">
                <h3 className="font-semibold text-slate-800">
                    {category.name}
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                    {category.taskCount} tasks
                </p>
            </div>

            <div className="mt-4 flex items-center gap-2">
                <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: category.color }}
                />

                <span className="text-xs text-slate-500">
                    {category.colorName || "Custom color"}
                </span>
            </div>
        </div>
    );
};

export default CategoryCard;
