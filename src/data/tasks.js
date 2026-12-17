const STORAGE_KEY = 'taskflow-tasks';

const VALID_PRIORITIES = new Set(['High', 'Medium', 'Low']);
const VALID_STATUSES = new Set(['Pending', 'In Progress', 'Completed']);

const defaultTasks = [
  {
    id: 1,
    title: 'Complete React Project',
    description: 'Finish the frontend development of TaskFlow.',
    priority: 'High',
    status: 'In Progress',
    dueDate: 'Dec 08, 2026'
  },
  {
    id: 2,
    title: 'Learn Flask API',
    description: 'Understand REST API development using Flask.',
    priority: 'Medium',
    status: 'Pending',
    dueDate: 'Dec 10, 2026'
  },
  {
    id: 3,
    title: 'Database Design',
    description: 'Create MySQL tables for users and tasks.',
    priority: 'High',
    status: 'Completed',
    dueDate: 'Dec 04, 2026'
  },
  {
    id: 4,
    title: 'Practice JavaScript',
    description: 'Practice JavaScript functions and arrays.',
    priority: 'Low',
    status: 'Pending',
    dueDate: 'Dec 12, 2026'
  }
];

function normalizeTask(task, index) {
  if (!task || typeof task !== 'object') {
    return null;
  }

  const title = typeof task.title === 'string' ? task.title.trim() : '';
  if (!title) {
    return null;
  }

  const priority = VALID_PRIORITIES.has(task.priority) ? task.priority : 'Medium';
  const status = VALID_STATUSES.has(task.status) ? task.status : 'Pending';

  return {
    id: task.id ?? index + 1,
    title,
    description: typeof task.description === 'string' && task.description.trim()
      ? task.description
      : 'No description provided.',
    priority,
    status,
    dueDate: typeof task.dueDate === 'string' && task.dueDate.trim()
      ? task.dueDate
      : 'No due date'
  };
}

export function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return defaultTasks;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return defaultTasks;
    }
    return parsed.map(normalizeTask).filter(Boolean);
  } catch {
    return defaultTasks;
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage write errors (e.g., private mode or quota exceeded)
  }
}
