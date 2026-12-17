import { Calendar, Trash2 } from 'lucide-react';

function TaskCard({ task, onDelete, onStatusChange }) {
  const priorityLabel = task.priority || 'Medium';
  const statusValue = task.status || 'Pending';

  return (

    <div className="task-card">

      <div className="task-card-top">

        <span className={`priority ${priorityLabel.toLowerCase()}`}>
          {priorityLabel}
        </span>

        <button
          type="button"
          className="delete-button"
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          <Trash2 size={17} />
        </button>

      </div>

      <h3>{task.title}</h3>

      <p className="task-description">
        {task.description}
      </p>

      <div className="task-card-bottom">

        <div className="task-date">
          <Calendar size={15} />
          <span>{task.dueDate}</span>
        </div>

        <select
          aria-label={`Status for ${task.title}`}
          className={`task-status ${statusValue.toLowerCase().replace(/\s+/g, '-')}`}
          value={statusValue}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
        >

          <option value="Pending">Pending</option>

          <option value="In Progress">In Progress</option>

          <option value="Completed">Completed</option>

        </select>

      </div>

    </div>

  );

}

export default TaskCard;
