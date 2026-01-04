
import React, { useState } from "react";
import { SelectInput } from "../../components/common/SelectElement";
import { TextInput } from "../../components/common/InputElement";

interface AddTaskProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: TaskFormState) => void;
}

export interface TaskFormState {
  nickname: string;
  title: string;
  status: string;
  project: string;
  priority: string;
  isReviewed: string;
  description: string;
  startDateAD: string;
  dueDateAD: string;
  doingLink: string;
  finalLink: string;
}

const initialState: TaskFormState = {
  nickname: "",
  title: "",
  status: "",
  project: "",
  priority: "",
  isReviewed: "",
  description: "",
  startDateAD: "",
  dueDateAD: "",
  doingLink: "",
  finalLink: "",
};

const AddTask: React.FC<AddTaskProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [form, setForm] = useState<TaskFormState>(initialState);

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-5xl rounded-xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between rounded-t-xl bg-gradient-to-r from-indigo-600 to-indigo-500 px-6 py-4 text-white">
          <h2 className="text-lg font-semibold">Add New Task</h2>
          <button onClick={onClose} className="text-2xl">
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <SelectInput
              label="Nickname"
              name="nickname"
              value={form.nickname}
              onChange={handleChange}
              options={[
                { label: "User 1", value: "user1" },
                { label: "User 2", value: "user2" },
              ]}
            />

            <TextInput
              label="Title"
              name="title"
              value={form.title}
              onChange={handleChange}
            />

            <SelectInput
              label="Status"
              name="status"
              value={form.status}
              onChange={handleChange}
              options={[
                { label: "Open", value: "open" },
                { label: "Done", value: "done" },
              ]}
            />

            <SelectInput
              label="Project"
              name="project"
              value={form.project}
              onChange={handleChange}
              options={[
                { label: "Project A", value: "a" },
                { label: "Project B", value: "b" },
              ]}
            />

            <SelectInput
              label="Priority"
              name="priority"
              value={form.priority}
              onChange={handleChange}
              options={[
                { label: "High", value: "high" },
                { label: "Low", value: "low" },
              ]}
            />

            <SelectInput
              label="Reviewed"
              name="isReviewed"
              value={form.isReviewed}
              onChange={handleChange}
              options={[
                { label: "Yes", value: "yes" },
                { label: "No", value: "no" },
              ]}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              name="description"
              rows={3}
              value={form.description}
              onChange={handleChange}
              className="w-full rounded-md border px-3 py-2 text-sm"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <TextInput
              label="Start Date (AD)"
              name="startDateAD"
              type="date"
              value={form.startDateAD}
              onChange={handleChange}
            />

            <TextInput
              label="Due Date (AD)"
              name="dueDateAD"
              type="date"
              value={form.dueDateAD}
              onChange={handleChange}
            />
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            <TextInput
              label="Doing Link"
              name="doingLink"
              value={form.doingLink}
              onChange={handleChange}
            />

            <TextInput
              label="Final Link"
              name="finalLink"
              value={form.finalLink}
              onChange={handleChange}
            />
          </div>

          <div className="flex justify-end gap-3 border-t pt-5">
            <button type="button" onClick={onClose}>
              Cancel
            </button>
            <button type="submit">Create Task</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTask;
