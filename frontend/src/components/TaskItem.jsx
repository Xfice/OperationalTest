import { useState } from "react";

export default function TaskItem({ task, onToggle, onDelete, onSave, busyId }) {
	const [isEditing, setIsEditing] = useState(false);
	const [title, setTitle] = useState(task.title);
	const [description, setDescription] = useState(task.description || "");
	const isBusy = busyId === task.id;

	const save = async () => {
		await onSave(task.id, { title: title.trim(), description: description.trim() || null });
		setIsEditing(false);
	};

	return (
		<li className={`task ${task.completed ? "completed" : ""}`}>
			<div className="task-main">
				<input
					type="checkbox"
					checked={task.completed}
					onChange={() => onToggle(task)}
					disabled={isBusy}
					title="Toggle completed"
				/>
				{isEditing ? (
					<div className="edit-fields">
						<input
							type="text"
							value={title}
							onChange={(e) => setTitle(e.target.value)}
							disabled={isBusy}
						/>
						<textarea
							value={description}
							onChange={(e) => setDescription(e.target.value)}
							disabled={isBusy}
							rows={3}
						/>
					</div>
				) : (
					<div className="text">
						<div className="title">{task.title}</div>
						{task.description ? <div className="desc">{task.description}</div> : null}
						<div className="meta">Created: {new Date(task.created_at).toLocaleString()}</div>
					</div>
				)}
			</div>
			<div className="actions">
				{isEditing ? (
					<>
						<button onClick={save} disabled={isBusy || !title.trim()}>
							{isBusy ? "Saving..." : "Save"}
						</button>
						<button className="secondary" onClick={() => setIsEditing(false)} disabled={isBusy}>
							Cancel
						</button>
					</>
				) : (
					<>
						<button onClick={() => setIsEditing(true)} disabled={isBusy}>
							Edit
						</button>
						<button className="danger" onClick={() => onDelete(task.id)} disabled={isBusy}>
							{isBusy ? "Working..." : "Delete"}
						</button>
					</>
				)}
			</div>
		</li>
	);
}


