import TaskItem from "./TaskItem.jsx";

export default function TaskList({ tasks, onToggle, onDelete, onSave, busyId }) {
	if (!tasks.length) {
		return <div className="empty">No tasks yet. Create your first task above.</div>;
	}
	return (
		<ul className="tasks">
			{tasks.map((t) => (
				<TaskItem key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} onSave={onSave} busyId={busyId} />
			))}
		</ul>
	);
}


