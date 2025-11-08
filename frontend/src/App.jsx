import { useEffect, useState } from "react";
import { api } from "./api.js";
import TaskForm from "./components/TaskForm.jsx";
import TaskList from "./components/TaskList.jsx";

export default function App() {
	const [tasks, setTasks] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [busyId, setBusyId] = useState(null);

	const load = async () => {
		setLoading(true);
		setError("");
		try {
			const res = await api.get("/tasks/");
			setTasks(res.data);
		} catch (e) {
			setError("Failed to load tasks. Is the backend running?");
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		load();
	}, []);

	const createTask = async (payload) => {
		setSubmitting(true);
		setError("");
		try {
			const res = await api.post("/tasks/", payload);
			setTasks((prev) => [res.data, ...prev]);
		} catch {
			setError("Failed to create task.");
		} finally {
			setSubmitting(false);
		}
	};

	const deleteTask = async (id) => {
		setBusyId(id);
		setError("");
		try {
			await api.delete(`/tasks/${id}/`);
			setTasks((prev) => prev.filter((t) => t.id !== id));
		} catch {
			setError("Failed to delete task.");
		} finally {
			setBusyId(null);
		}
	};

	const toggleCompleted = async (task) => {
		setBusyId(task.id);
		setError("");
		try {
			const res = await api.patch(`/tasks/${task.id}/`, { completed: !task.completed });
			setTasks((prev) => prev.map((t) => (t.id === task.id ? res.data : t)));
		} catch {
			setError("Failed to update task.");
		} finally {
			setBusyId(null);
		}
	};

	const saveTask = async (id, payload) => {
		setBusyId(id);
		setError("");
		try {
			const res = await api.put(`/tasks/${id}/`, payload);
			setTasks((prev) => prev.map((t) => (t.id === id ? res.data : t)));
		} catch {
			setError("Failed to save task.");
		} finally {
			setBusyId(null);
		}
	};

	return (
		<div className="container">
			<h1>Task Manager</h1>
			{error ? <div className="error">{error}</div> : null}
			<TaskForm onCreate={createTask} isSubmitting={submitting} />
			<div className="card">
				<div className="row header">
					<h2>Tasks</h2>
					<button className="secondary" onClick={load} disabled={loading}>
						{loading ? "Refreshing..." : "Refresh"}
					</button>
				</div>
				{loading ? <div className="loading">Loading tasks...</div> : null}
				<TaskList tasks={tasks} onToggle={toggleCompleted} onDelete={deleteTask} onSave={saveTask} busyId={busyId} />
			</div>
			<footer className="footer">React + Vite • Django REST Framework</footer>
		</div>
	);
}


