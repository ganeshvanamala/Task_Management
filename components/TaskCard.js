import { useState } from "react";

export default function TaskCard({ task, onUpdate, onDelete }) {
  const [isUpdating, setIsUpdating] = useState(false);

  const statusColors = {
    TODO: "var(--primary)",
    IN_PROGRESS: "var(--warning)",
    DONE: "var(--success)"
  };

  const cycleStatus = async () => {
    setIsUpdating(true);
    const nextStatus = task.status === "TODO" ? "IN_PROGRESS" : task.status === "IN_PROGRESS" ? "DONE" : "TODO";
    await onUpdate(task.id, { status: nextStatus });
    setIsUpdating(false);
  };

  return (
    <div className="glass-card animate-fade-in" style={{ padding: "20px", position: "relative", overflow: "hidden" }}>
      <div 
        style={{ 
          position: "absolute", 
          top: 0, left: 0, width: "4px", height: "100%", 
          backgroundColor: statusColors[task.status] 
        }} 
      />
      
      <div className="flex justify-between items-center" style={{ marginBottom: "12px" }}>
        <h3 style={{ margin: 0, fontSize: "1.1rem" }}>{task.title}</h3>
        <span 
          style={{ 
            fontSize: "0.75rem", 
            padding: "4px 8px", 
            borderRadius: "12px", 
            backgroundColor: `${statusColors[task.status]}33`,
            color: statusColors[task.status],
            fontWeight: "bold",
            cursor: "pointer"
          }}
          onClick={cycleStatus}
        >
          {task.status.replace("_", " ")}
        </span>
      </div>
      
      {task.description && (
        <p style={{ opacity: 0.8, fontSize: "0.9rem", marginBottom: "16px", lineHeight: "1.4" }}>
          {task.description}
        </p>
      )}
      
      <div className="flex justify-between items-center" style={{ marginTop: "auto", paddingTop: "12px", borderTop: "1px solid var(--border)" }}>
        <span style={{ fontSize: "0.75rem", opacity: 0.6 }}>
          {new Date(task.createdAt).toLocaleDateString()}
        </span>
        <button 
          onClick={() => onDelete(task.id)}
          className="btn btn-outline btn-danger"
          style={{ padding: "6px 12px", fontSize: "0.8rem" }}
          disabled={isUpdating}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
