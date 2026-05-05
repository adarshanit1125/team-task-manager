"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
    const router = useRouter();

    const [projects, setProjects] = useState<any[]>([]);
    const [tasks, setTasks] = useState<any[]>([]);
    const [projectName, setProjectName] = useState("");

    // 🔐 Protect route
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            router.push("/login");
        } else {
            fetchProjects();
            fetchTasks();
        }
    }, []);

    // 📦 Fetch Projects
    const fetchProjects = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch("/api/projects", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) return;

            const data = await res.json();
            setProjects(data);

        } catch (err) {
            console.log(err);
        }
    };

    // 📦 Fetch Tasks
    const fetchTasks = async () => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch("/api/tasks", {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) return;

            const data = await res.json();
            setTasks(data);

        } catch (err) {
            console.log(err);
        }
    };

    // ➕ Create Project
    const createProject = async () => {
        if (!projectName) return;

        const token = localStorage.getItem("token");

        const res = await fetch("/api/projects", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
                name: projectName,
                description: "New project",
            }),
        });

        if (res.ok) {
            setProjectName("");
            fetchProjects();
        } else {
            alert("Only admin can create project");
        }
    };

    // 🔄 Update Task Status
    const updateStatus = async (taskId: string, status: string) => {
        await fetch("/api/tasks", {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ taskId, status }),
        });

        fetchTasks(); // 🔥 refresh UI
    };

    // 🚪 Logout
    const logout = () => {
        localStorage.removeItem("token");
        router.push("/login");
    };

    return (
        <div className="p-6 text-white bg-black min-h-screen">

            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Dashboard</h1>
                <button
                    onClick={logout}
                    className="bg-red-500 px-4 py-1 rounded"
                >
                    Logout
                </button>
            </div>

            {/* Stats */}
            <div className="flex gap-4 mb-6">
                <div className="bg-gray-700 p-4 rounded">
                    Total: {tasks.length}
                </div>
                <div className="bg-green-700 p-4 rounded">
                    Done: {tasks.filter(t => t.status === "done").length}
                </div>
                <div className="bg-yellow-700 p-4 rounded">
                    Pending: {tasks.filter(t => t.status !== "done").length}
                </div>
            </div>

            {/* Create Project */}
            <div className="mb-6">
                <h2 className="mb-2">Create Project</h2>
                <div className="flex gap-2">
                    <input
                        className="border p-2 text-black"
                        placeholder="Project name"
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                    />
                    <button
                        onClick={createProject}
                        className="bg-green-500 px-4"
                    >
                        Create
                    </button>
                </div>
            </div>

            {/* Projects */}
            <div className="mb-6">
                <h2 className="mb-2">Projects</h2>

                {projects.map((p) => (
                    <div
                        key={p._id}
                        className="border p-3 mb-2 flex justify-between"
                    >
                        {p.name}
                    </div>
                ))}
            </div>

            {/* Tasks */}
            <div>
                <h2 className="mb-2">Tasks</h2>

                {tasks.map((t) => (
                    <div
                        key={t._id}
                        className="border p-3 mb-2 flex justify-between items-center"
                    >
                        <span>
                            {t.title} - <b>{t.status}</b>
                        </span>

                        <div className="flex gap-2">
                            <button
                                onClick={() => updateStatus(t._id, "in-progress")}
                                className="bg-yellow-500 px-2"
                            >
                                In Progress
                            </button>

                            <button
                                onClick={() => updateStatus(t._id, "done")}
                                className="bg-green-500 px-2"
                            >
                                Done
                            </button>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}