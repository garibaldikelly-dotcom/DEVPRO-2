// Usuarios demo
const demoUsers = [
  {
    id: 1,
    name: "Admin",
    email: "admin@devpro.com",
    role: "Admin"
  },
  {
    id: 2,
    name: "Dev",
    email: "dev@devpro.com",
    role: "Developer"
  },
  {
    id: 3,
    name: "Viewer",
    email: "viewer@devpro.com",
    role: "Viewer"
  }
];

// Proyectos
const demoProjects = [
  {
    id: 1,
    name: "DevPro Platform",
    status: "Activo",
    priority: "Alta",
    progress: 65,
    members: [1, 2]
  }
];

// Tareas
const demoTasks = [
  {
    id: 1,
    title: "Diseñar Login UI",
    description: "Pantalla de autenticación",
    status: "todo",
    priority: "alta",
    assignedTo: 2,
    hours: 4
  },
  {
    id: 2,
    title: "Kanban Drag & Drop",
    description: "Mover tareas",
    status: "progress",
    priority: "media",
    assignedTo: 2,
    hours: 6
  },
  {
    id: 3,
    title: "Dashboard Métricas",
    description: "KPIs principales",
    status: "review",
    priority: "alta",
    assignedTo: 1,
    hours: 5
  }
];
