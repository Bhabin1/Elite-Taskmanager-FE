// src/pages/TaskManager.tsx
import React, { useState } from "react";

interface Task {
  id: number;
  title: string;
  description: string;
  startDate: string;
  priority: string;
  status: string;
  project: string;
  doingLink?: string;
  finalLink?: string;
  isReviewed?: boolean;
}

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Add New DateField in CodeGen",
    description: "Codegen",
    startDate: "2082-09-18",
    priority: "-",
    status: "Doing",
    project: "Task",
    doingLink: "Link",
  },
  {
    id: 2,
    title: "Create table and insert",
    description: "null",
    startDate: "2082-09-18",
    priority: "-",
    status: "Doing",
    project: "SSF",
    doingLink: "Link",
  },
  // Add more tasks as needed
];

const TaskManager: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [filterTitle, setFilterTitle] = useState("");

  const handleDelete = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto bg-white p-6 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold mb-4">TASK</h1>

        {/* Filter & Add */}
        <div className="flex flex-wrap gap-2 mb-4">
          <input
            type="text"
            placeholder="Title"
            className="border px-3 py-1 rounded"
            value={filterTitle}
            onChange={(e) => setFilterTitle(e.target.value)}
          />
          {/* Add more filters here if needed */}
          <button className="bg-green-500 text-white px-4 py-1 rounded hover:bg-green-600">
            Add
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-gray-100">
                <th className="border px-3 py-2 text-left">Title</th>
                <th className="border px-3 py-2">startDate</th>
                <th className="border px-3 py-2">Priority</th>
                <th className="border px-3 py-2">Status</th>
                <th className="border px-3 py-2">Project</th>
                <th className="border px-3 py-2">Doing Link</th>
                <th className="border px-3 py-2">Final Link</th>
                <th className="border px-3 py-2">isReviewed</th>
                <th className="border px-3 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks
                .filter((task) =>
                  task.title.toLowerCase().includes(filterTitle.toLowerCase())
                )
                .map((task) => (
                  <tr key={task.id} className="hover:bg-gray-50">
                    <td className="border px-3 py-2">
                      <div>{task.title}</div>
                      <div className="text-gray-500 text-sm">{task.description}</div>
                    </td>
                    <td className="border px-3 py-2">{task.startDate}</td>
                    <td className="border px-3 py-2">{task.priority}</td>
                    <td className="border px-3 py-2">{task.status}</td>
                    <td className="border px-3 py-2">{task.project}</td>
                    <td className="border px-3 py-2 text-blue-600 underline cursor-pointer">
                      {task.doingLink || "-"}
                    </td>
                    <td className="border px-3 py-2">{task.finalLink || "-"}</td>
                    <td className="border px-3 py-2">{task.isReviewed ? "Yes" : "-"}</td>
                    <td className="border px-3 py-2 flex gap-2">
                      <button className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600">
                        Change
                      </button>
                      <button
                        onClick={() => handleDelete(task.id)}
                        className="bg-gray-500 text-white px-3 py-1 rounded hover:bg-gray-600"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TaskManager;
