"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import TaskCard from "../../components/TaskCard";
import TaskModal from "../../components/TaskModal";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated") {
      fetchTasks();
    }
  }, [status, router]);

  const fetchTasks = async () => {
    try {
      const res = await fetch("/api/tasks");
      if (res.ok) {
        const data = await res.json();
        setTasks(data);
      }
    } catch (error) {
      console.error("Failed to fetch tasks", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData) => {
    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(taskData)
      });
      if (res.ok) {
        setIsModalOpen(false);
        fetchTasks();
      }
    } catch (error) {
      console.error("Failed to create task", error);
    }
  };

  const handleUpdateTask = async (id, data) => {
    try {
      const res = await fetch(`/api/tasks/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        fetchTasks();
      }
    } catch (error) {
      console.error("Failed to update task", error);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      const res = await fetch(`/api/tasks/${id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        fetchTasks();
      }
    } catch (error) {
      console.error("Failed to delete task", error);
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="container" style={{ paddingTop: "20px", display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh" }}>
        <div style={{ fontSize: "1.5rem", opacity: 0.7 }}>Loading your workspace...</div>
      </div>
    );
  }

  // Group tasks
  const todoTasks = tasks.filter(t => t.status === "TODO");
  const inProgressTasks = tasks.filter(t => t.status === "IN_PROGRESS");
  const doneTasks = tasks.filter(t => t.status === "DONE");

  return (
    <div className="container" style={{ paddingTop: "20px", paddingBottom: "60px" }}>
      <Navbar />
      
      <div className="flex justify-between items-center" style={{ marginBottom: "32px", marginTop: "20px" }}>
        <h2>Your Tasks</h2>
        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
          + New Task
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
        
        {/* TODO Column */}
        <div className="glass-panel" style={{ padding: "20px", minHeight: "60vh" }}>
          <h3 style={{ marginBottom: "20px", paddingBottom: "12px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between" }}>
            <span>To Do</span>
            <span style={{ opacity: 0.6 }}>{todoTasks.length}</span>
          </h3>
          <div className="flex-col gap-4">
            {todoTasks.map(task => (
              <TaskCard key={task.id} task={task} onUpdate={handleUpdateTask} onDelete={handleDeleteTask} />
            ))}
            {todoTasks.length === 0 && (
              <div style={{ textAlign: "center", opacity: 0.5, padding: "20px" }}>No tasks in To Do</div>
            )}
          </div>
        </div>

        {/* IN PROGRESS Column */}
        <div className="glass-panel" style={{ padding: "20px", minHeight: "60vh" }}>
          <h3 style={{ marginBottom: "20px", paddingBottom: "12px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between" }}>
            <span>In Progress</span>
            <span style={{ opacity: 0.6 }}>{inProgressTasks.length}</span>
          </h3>
          <div className="flex-col gap-4">
            {inProgressTasks.map(task => (
              <TaskCard key={task.id} task={task} onUpdate={handleUpdateTask} onDelete={handleDeleteTask} />
            ))}
            {inProgressTasks.length === 0 && (
              <div style={{ textAlign: "center", opacity: 0.5, padding: "20px" }}>No tasks in progress</div>
            )}
          </div>
        </div>

        {/* DONE Column */}
        <div className="glass-panel" style={{ padding: "20px", minHeight: "60vh" }}>
          <h3 style={{ marginBottom: "20px", paddingBottom: "12px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between" }}>
            <span>Done</span>
            <span style={{ opacity: 0.6 }}>{doneTasks.length}</span>
          </h3>
          <div className="flex-col gap-4">
            {doneTasks.map(task => (
              <TaskCard key={task.id} task={task} onUpdate={handleUpdateTask} onDelete={handleDeleteTask} />
            ))}
            {doneTasks.length === 0 && (
              <div style={{ textAlign: "center", opacity: 0.5, padding: "20px" }}>No completed tasks</div>
            )}
          </div>
        </div>
      </div>

      <TaskModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleCreateTask} 
      />
    </div>
  );
}
