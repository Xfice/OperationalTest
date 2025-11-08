import { useState } from "react";

export default function TaskForm({ onCreate, isSubmitting }) {
	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!title.trim()) return;
		onCreate({ title: title.trim(), description: description.trim() || null }).then(() => {
			setTitle("");
			setDescription("");
		});
	};

	return (
		<form className="card" onSubmit={handleSubmit}>
			<h2>Create Task</h2>
			<div className="row">
				<input
					type="text"
					placeholder="Title"
					value={title}
					onChange={(e) => setTitle(e.target.value)}
					disabled={isSubmitting}
					required
				/>
			</div>
			<div className="row">
				<textarea
					placeholder="Description (optional)"
					value={description}
					onChange={(e) => setDescription(e.target.value)}
					disabled={isSubmitting}
					rows={3}
				/>
			</div>
			<div className="row">
				<button type="submit" disabled={isSubmitting}>
					{isSubmitting ? "Creating..." : "Add Task"}
				</button>
			</div>
		</form>
	);
}


