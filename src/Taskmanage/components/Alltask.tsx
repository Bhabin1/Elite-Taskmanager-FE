"use client";
import React, { useState } from "react";
import { Trash2, Edit, ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import AddTask, { type TaskFormState } from "./Addtask";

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

const normalizeUrl = (url?: string) => {
  if (!url) return undefined;
  return url.startsWith("http://") || url.startsWith("https://")
    ? url
    : `https://${url}`;
};

const TaskManager: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filterTitle, setFilterTitle] = useState("");
  const [isAddOpen, setIsAddOpen] = useState(false);

  const handleDelete = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleAddSubmit = (data: TaskFormState) => {
    const newTask: Task = {
      id: Date.now(),
      title: data.title,
      description: data.description,
      startDate: data.startDateAD,
      priority: data.priority,
      status: data.status,
      project: data.project,
      doingLink: data.doingLink || undefined,
      finalLink: data.finalLink || undefined,
      isReviewed: data.isReviewed === "yes",
    };

    setTasks((prev) => [...prev, newTask]);
    setIsAddOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-4 sm:mb-0">
            Task Manager
          </h1>

          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              placeholder="Search by Title..."
              className="border border-gray-300 px-4 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={filterTitle}
              onChange={(e) => setFilterTitle(e.target.value)}
            />
            <button
              onClick={() => setIsAddOpen(true)}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow hover:bg-indigo-700 transition"
            >
              Add Task
            </button>
          </div>
        </div>

        {/* Tasks Table */}
        <div className="overflow-x-auto">
          <table className="w-full table-auto border-collapse shadow-md rounded-xl overflow-hidden">
            <thead className="bg-indigo-50">
              <tr>
                <th className="px-4 py-2 text-left">Title & Description</th>
                <th className="px-4 py-2">Start Date</th>
                <th className="px-4 py-2">Priority</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Project</th>
                <th className="px-4 py-2">Doing Link</th>
                <th className="px-4 py-2">Final Link</th>
                <th className="px-4 py-2">Reviewed</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>

            <tbody>
              {tasks
                .filter((task) =>
                  task.title.toLowerCase().includes(filterTitle.toLowerCase())
                )
                .map((task) => (
                  <motion.tr
                    key={task.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white border-b hover:bg-gray-50 transition"
                  >
                    <td className="px-4 py-2">
                      <div className="font-semibold text-gray-800">
                        {task.title}
                      </div>
                      <div className="text-gray-500 text-sm">
                        {task.description}
                      </div>
                    </td>

                    <td className="px-4 py-2">{task.startDate}</td>

                    <td className="px-4 py-2">
                      <span className="px-2 py-1 rounded-full bg-indigo-500 text-white text-xs">
                        {task.priority}
                      </span>
                    </td>

                    <td className="px-4 py-2">{task.status}</td>

                    <td className="px-4 py-2">{task.project}</td>

                    <td className="px-4 py-2">
                      {task.doingLink ? (
                        <a
                          href={normalizeUrl(task.doingLink)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center text-blue-600 hover:underline"
                        >
                          <ExternalLink size={14} className="mr-1" />
                          Link
                        </a>
                      ) : (
                        "-"
                      )}
                    </td>

                    <td className="px-4 py-2">
                      {task.finalLink ? (
                        <a
                          href={normalizeUrl(task.finalLink)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline"
                        >
                          Link
                        </a>
                      ) : (
                        "-"
                      )}
                    </td>

                    <td className="px-4 py-2">
                      {task.isReviewed ? "Yes" : "-"}
                    </td>

                    <td className="px-4 py-2 flex gap-2">
                      <button className="bg-green-500 text-white px-3 py-1 rounded flex items-center gap-1">
                        <Edit size={14} /> Change
                      </button>
                      <button
                        onClick={() => handleDelete(task.id)}
                        className="bg-red-500 text-white px-3 py-1 rounded flex items-center gap-1"
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </td>
                  </motion.tr>
                ))}
            </tbody>
          </table>

          {tasks.length === 0 && (
            <div className="text-center py-10 text-gray-500">
              No tasks added yet.
            </div>
          )}
        </div>
      </div>

      {/* Add Task Modal */}
      <AddTask
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSubmit={handleAddSubmit}
      />
    </div>
  );
};

export default TaskManager;
