export type TaskStatus = "To Do" | "In Progress" | "Completed";

export type TaskPriority = "Low" | "Medium" | "High";

// export interface SubTask {
//   id: number;
//   title: string;
//   status: TaskStatus;
// }

export interface Assignee {
  id: number;
  name: string;
  email: string;
  avatar: string;
  avatar2 : string;
}

export interface SubTask {
  id: number;
  title: string;
  completed: boolean;
}
export interface Task {
  id: number;
  title: string;
  description: string;

  status: TaskStatus;
  priority: TaskPriority;

  assignee: Assignee;

  dueDate: string;
  createdAt: string;
  updatedAt: string;

  project: string;
  workstream: string;

  tags: string[];
  archived?: boolean;
  subTasks?: SubTask[];
}