import { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const limit = 5;

    const fetchTasks = async (page = 1) => {
        try {
            const res = await api.get(`/tasks?page=${page}&limit=${limit}`);

            setTasks(res.data.data.tasks);
            setTotalPages(res.data.data.totalPages);
            setCurrentPage(res.data.data.currentPage);
        } catch (err) {
            console.log("Error fetching tasks");
        }
    };

    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await api.post("/users/logout");
            navigate("/");
        } catch (err) {
            console.log("Logout failed");
        }
    };

    useEffect(() => {
        fetchTasks(currentPage);
    }, [currentPage]);

    const createTask = async (e) => {
        e.preventDefault();
        await api.post("/tasks", { title, description });
        setTitle("");
        setDescription("");
        fetchTasks();
    };

    const updateTask = async (id, updatedData) => {
        try {
            await api.put(`/tasks/${id}`, updatedData);
            fetchTasks();
        } catch (err) {
            console.log("Update failed");
        }
    };

    const toggleStatus = async (task) => {
        try {
            await api.patch(`/tasks/${task._id}/status`, {
                ...task,
                status: task.status === "pending" ? "completed" : "pending"
            });
            fetchTasks();
        } catch (err) {
            console.log("Status update failed", err);
        }
    };

    const deleteTask = async (id) => {
        await api.delete(`/tasks/${id}`);
        fetchTasks();
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            {/* Header */}
            <div className="max-w-5xl mx-auto mb-8 flex justify-between items-center">
                <h1 className="text-3xl font-bold">Task Manager</h1>

                <button
                    onClick={handleLogout}
                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition shadow"
                >
                    Logout
                </button>
            </div>

            <div className="max-w-5xl mx-auto">

                {/* Task Form */}
                <form
                    onSubmit={createTask}
                    className="bg-white shadow-md rounded-xl p-6 mb-8 space-y-4"
                >
                    <h2 className="text-lg font-semibold">Add New Task</h2>

                    <input
                        type="text"
                        placeholder="Title"
                        className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <textarea
                        placeholder="Description"
                        className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />

                    <button
                        type="submit"
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                        Add Task
                    </button>
                </form>

                {/* Task List */}
                <div className="grid md:grid-cols-2 gap-6">
                    {tasks.map((task) => (
                        <div
                            key={task._id}
                            className="bg-white shadow-md rounded-xl p-5"
                        >
                            {editingId === task._id ? (
                                <>
                                    <input
                                        className="w-full border rounded-lg px-3 py-2 mb-2"
                                        value={editTitle}
                                        onChange={(e) => setEditTitle(e.target.value)}
                                    />

                                    <textarea
                                        className="w-full border rounded-lg px-3 py-2 mb-2"
                                        value={editDescription}
                                        onChange={(e) => setEditDescription(e.target.value)}
                                    />

                                    <div className="flex gap-3">
                                        <button
                                            onClick={() => {
                                                updateTask(task._id, {
                                                    title: editTitle,
                                                    description: editDescription,
                                                    status: task.status
                                                });
                                                setEditingId(null);
                                            }}
                                            className="bg-green-500 text-white px-3 py-1 rounded"
                                        >
                                            Save
                                        </button>

                                        <button
                                            onClick={() => setEditingId(null)}
                                            className="bg-gray-400 text-white px-3 py-1 rounded"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <h3 className="text-xl font-semibold">{task.title}</h3>
                                    <p className="text-gray-600 mt-2">{task.description}</p>

                                    <div className="flex justify-between items-center mt-4">
                                        <button
                                            onClick={() => toggleStatus(task)}
                                            className={`text-sm px-3 py-1 rounded-full ${task.status === "completed"
                                                ? "bg-green-100 hover:bg-green-200 text-green-600"
                                                : "bg-yellow-100 hover:bg-yellow-200 text-yellow-600"
                                                }`}
                                        >
                                            {task.status}
                                        </button>

                                        <div className="flex gap-3">
                                            <button
                                                onClick={() => {
                                                    setEditingId(task._id);
                                                    setEditTitle(task.title);
                                                    setEditDescription(task.description);
                                                }}
                                                className="text-blue-500 hover:text-blue-700 text-sm"
                                            >
                                                Edit
                                            </button>

                                            <button
                                                onClick={() => deleteTask(task._id)}
                                                className="text-red-500 hover:text-red-700 text-sm"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </div>
                {/* Pagination */}
                <div className="flex justify-center items-center mt-10 gap-2 flex-wrap">

                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage((prev) => prev - 1)}
                        className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
                    >
                        Prev
                    </button>

                    {[...Array(totalPages)].map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentPage(index + 1)}
                            className={`px-4 py-2 rounded ${currentPage === index + 1
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-200"
                                }`}
                        >
                            {index + 1}
                        </button>
                    ))}

                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage((prev) => prev + 1)}
                        className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
                    >
                        Next
                    </button>

                </div>

            </div>
        </div>
    );
};

export default Dashboard;