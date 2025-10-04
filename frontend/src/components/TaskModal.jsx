import React, { useState, useEffect } from "react";

export default function TaskModal({ show, onClose, editing, onSave }) {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("todo");
  const [tags, setTags] = useState("");

  useEffect(() => {
    if (editing) {
      setTitle(editing.title || "");
      setStatus(editing.status || "todo");
      setTags(editing.tags?.join(",") || "");
    } else {
      setTitle("");
      setStatus("todo");
      setTags("");
    }
  }, [editing, show]);

  const handleSubmit = () => {
    if (!title.trim()) return; // prevent empty tasks
    const taskData = {
      _id: editing?._id,
      title,
      status,
      tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
    };
    onSave(taskData);
    onClose(); // close modal after save
  };

  if (!show) return null;

  return (
    <>
      <div className="modal fade show d-block" tabIndex="-1" role="dialog">
        <div className="modal-dialog" role="document">
          <div className="modal-content">
            {/* Header */}
            <div className="modal-header">
              <h5 className="modal-title">
                {editing ? "Edit Task" : "Add Task"}
              </h5>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={onClose}
              ></button>
            </div>

            {/* Body */}
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Task Title</label>
                <input
                  type="text"
                  className="form-control"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter task title"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="todo">To Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Tags (comma separated)</label>
                <input
                  type="text"
                  className="form-control"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="e.g. frontend, urgent"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onClose}>
                Cancel
              </button>
              <button type="button" className="btn btn-success" onClick={handleSubmit}>
                Save Task
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Backdrop */}
      <div className="modal-backdrop fade show"></div>
    </>
  );
}
