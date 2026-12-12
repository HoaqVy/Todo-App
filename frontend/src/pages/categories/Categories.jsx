
import { useState } from "react";
import { FolderPlus, Search, Tags } from "lucide-react";
import toast from "react-hot-toast";

import CategoryCard from "../../components/categories/CategoryCard";
import CategoryModal from "../../components/categories/CategoryModal";

const initialCategories = [
    {
        id: 1,
        name: "Work",
        color: "#8B5CF6",
        colorName: "Violet",
        taskCount: 8,
    },
    {
        id: 2,
        name: "Personal",
        color: "#3B82F6",
        colorName: "Blue",
        taskCount: 5,
    },
    {
        id: 3,
        name: "Study",
        color: "#22C55E",
        colorName: "Green",
        taskCount: 6,
    },
    {
        id: 4,
        name: "Health",
        color: "#F97316",
        colorName: "Orange",
        taskCount: 3,
    },
    {
        id: 5,
        name: "Shopping",
        color: "#EC4899",
        colorName: "Pink",
        taskCount: 4,
    },
];

const Categories = () => {
    const [categories, setCategories] = useState(initialCategories);
    const [search, setSearch] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState(null);

    // Search categories
    const filteredCategories = categories.filter((category) =>
        category.name.toLowerCase().includes(search.toLowerCase().trim())
    );

    // Open Add Modal
    const handleAdd = () => {
        setSelectedCategory(null);
        setIsModalOpen(true);
    };

    // Open Edit Modal
    const handleEdit = (category) => {
        setSelectedCategory(category);
        setIsModalOpen(true);
    };

    // Save Category
    const handleSubmit = (categoryData) => {
        if (
            categories.some(
                (category) =>
                    category.name.toLowerCase() ===
                    categoryData.name.toLowerCase() &&
                    category.id !== categoryData.id
            )
        ) {
            toast.error("This category name already exists.");
            return;
        }

        if (selectedCategory) {
            setCategories((previous) =>
                previous.map((category) =>
                    category.id === selectedCategory.id
                        ? { ...categoryData, id: selectedCategory.id }
                        : category
                )
            );

            toast.success("Category updated successfully.");
        } else {
            setCategories((previous) => [
                ...previous,
                {
                    ...categoryData,
                    id: Date.now(),
                    taskCount: 0,
                },
            ]);

            toast.success("Category created successfully.");
        }

        setIsModalOpen(false);
        setSelectedCategory(null);
    };

    // Delete Category
    const handleDelete = (id) => {
        const category = categories.find((item) => item.id === id);

        if (!category) return;

        const confirmed = window.confirm(
            `Are you sure you want to delete "${category.name}"?`
        );

        if (!confirmed) return;

        setCategories((previous) =>
            previous.filter((item) => item.id !== id)
        );

        toast.success("Category deleted successfully.");
    };

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                        <Tags size={22} />
                    </div>

                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">
                            Categories
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            Organize your tasks into different categories.
                        </p>
                    </div>
                </div>

                <button
                    onClick={handleAdd}
                    className="flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                    <FolderPlus size={18} />
                    Add Category
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500">Total Categories</p>
                    <p className="mt-2 text-2xl font-bold text-slate-900">
                        {categories.length}
                    </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500">Total Tasks</p>
                    <p className="mt-2 text-2xl font-bold text-slate-900">
                        {categories.reduce(
                            (total, category) => total + category.taskCount,
                            0
                        )}
                    </p>
                </div>
            </div>

            {/* Search */}
            <div className="relative">
                <Search
                    size={18}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                    type="text"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search categories..."
                    className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 text-sm focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                />
            </div>

            {/* Category List */}
            {filteredCategories.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-12 text-center">
                    <Tags size={32} className="mx-auto text-slate-300" />

                    <h3 className="mt-3 font-semibold text-slate-700">
                        No categories found
                    </h3>

                    <p className="mt-1 text-sm text-slate-400">
                        Try another search or create a new category.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredCategories.map((category) => (
                        <CategoryCard
                            key={category.id}
                            category={category}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            )}

            {/* Category Modal */}
            <CategoryModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setSelectedCategory(null);
                }}
                onSubmit={handleSubmit}
                category={selectedCategory}
            />
        </div>
    );
};

export default Categories;
