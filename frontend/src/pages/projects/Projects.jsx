
import { useState } from "react";
import { FolderKanban, FolderPlus, Search } from "lucide-react";
import toast from "react-hot-toast";

import ProjectCard from "../../components/projects/ProjectCard";
import ProjectModal from "../../components/projects/ProjectModal";

const initialProjects = [
    {
        id: 1,
        name: "Portfolio Website",
        description: "Design and develop a personal portfolio website.",
        color: "#8B5CF6",
        totalTasks: 8,
        completedTasks: 5,
        status: "Active",
    },
    {
        id: 2,
        name: "Learning React",
        description: "Learn React, hooks and modern frontend development.",
        color: "#3B82F6",
        totalTasks: 10,
        completedTasks: 4,
        status: "Active",
    },
    {
        id: 3,
        name: "Personal Goals",
        description: "Track personal development and daily goals.",
        color: "#22C55E",
        totalTasks: 6,
        completedTasks: 6,
        status: "Completed",
    },
    {
        id: 4,
        name: "UI/UX Design",
        description: "Practice user interface and user experience design.",
        color: "#F97316",
        totalTasks: 5,
        completedTasks: 2,
        status: "Active",
    },
];

const Projects = () => {
    const [projects, setProjects] = useState(initialProjects);
    const [search, setSearch] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProject, setSelectedProject] = useState(null);

    // Search projects
    const filteredProjects = projects.filter((project) =>
        project.name.toLowerCase().includes(search.toLowerCase().trim())
    );

    // Statistics
    const totalProjects = projects.length;

    const completedProjects = projects.filter(
        (project) => project.status === "Completed"
    ).length;

    const totalTasks = projects.reduce(
        (total, project) => total + project.totalTasks,
        0
    );

    // Open Add Modal
    const handleAdd = () => {
        setSelectedProject(null);
        setIsModalOpen(true);
    };

    // Open Edit Modal
    const handleEdit = (project) => {
        setSelectedProject(project);
        setIsModalOpen(true);
    };

    // Save Project
    const handleSubmit = (projectData) => {
        const isDuplicate = projects.some(
            (project) =>
                project.name.toLowerCase() ===
                projectData.name.toLowerCase() &&
                project.id !== projectData.id
        );

        if (isDuplicate) {
            toast.error("This project name already exists.");
            return;
        }

        if (selectedProject) {
            setProjects((previous) =>
                previous.map((project) =>
                    project.id === selectedProject.id
                        ? { ...projectData, id: selectedProject.id }
                        : project
                )
            );

            toast.success("Project updated successfully.");
        } else {
            setProjects((previous) => [
                ...previous,
                {
                    ...projectData,
                    id: Date.now(),
                    totalTasks: 0,
                    completedTasks: 0,
                    status: "Active",
                },
            ]);

            toast.success("Project created successfully.");
        }

        setIsModalOpen(false);
        setSelectedProject(null);
    };

    // Delete Project
    const handleDelete = (id) => {
        const project = projects.find((item) => item.id === id);

        if (!project) return;

        const confirmed = window.confirm(
            `Are you sure you want to delete "${project.name}"?`
        );

        if (!confirmed) return;

        setProjects((previous) =>
            previous.filter((item) => item.id !== id)
        );

        toast.success("Project deleted successfully.");
    };

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                        <FolderKanban size={22} />
                    </div>

                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">
                            Projects
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            Organize and track progress across your projects.
                        </p>
                    </div>
                </div>

                <button
                    onClick={handleAdd}
                    className="flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                >
                    <FolderPlus size={18} />
                    Add Project
                </button>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500">Total Projects</p>
                    <p className="mt-2 text-2xl font-bold text-slate-900">
                        {totalProjects}
                    </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500">Completed Projects</p>
                    <p className="mt-2 text-2xl font-bold text-green-600">
                        {completedProjects}
                    </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                    <p className="text-sm text-slate-500">Total Tasks</p>
                    <p className="mt-2 text-2xl font-bold text-slate-900">
                        {totalTasks}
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
                    placeholder="Search projects..."
                    className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 text-sm focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                />
            </div>

            {/* Project List */}
            {filteredProjects.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-12 text-center">
                    <FolderKanban
                        size={32}
                        className="mx-auto text-slate-300"
                    />

                    <h3 className="mt-3 font-semibold text-slate-700">
                        No projects found
                    </h3>

                    <p className="mt-1 text-sm text-slate-400">
                        Try another search or create a new project.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredProjects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                        />
                    ))}
                </div>
            )}

            {/* Project Modal */}
            <ProjectModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setSelectedProject(null);
                }}
                onSubmit={handleSubmit}
                project={selectedProject}
            />
        </div>
    );
};

export default Projects;
