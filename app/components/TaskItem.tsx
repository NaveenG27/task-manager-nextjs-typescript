"use client";

type TaskItemProps = {
  title: string;
  completed: boolean;
  onDelete: () => void;
  onToggle: () => void;
};

function TaskItem({ title, completed, onDelete, onToggle }: TaskItemProps) {
  return (
    <div style={{ marginBottom: "8px" }}>
      <span
        onClick={onToggle}
        style={{ cursor: "pointer" }}
      >
        {completed ? "✅" : "⬜"}
      </span>

      <span
        onClick={onToggle}
        style={{
          marginLeft: "8px",
          cursor: "pointer",
          textDecoration: completed ? "line-through" : "none",
        }}
      >
        {title}
      </span>

      <button
        style={{ marginLeft: "12px" }}
        onClick={onDelete}
      >
        Delete
      </button>
    </div>
  );
}

export default TaskItem;
