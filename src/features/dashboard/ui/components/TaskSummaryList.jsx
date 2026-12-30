import React from "react";
import {
  TaskPriorityBadge,
  TaskStatusBadge,
} from "../../../admin Module/tasks/ui/components/TaskBadges";
import { formatDate, isOverdue } from "../../../admin Module/tasks/utils/taskHelpers";

const TaskSummaryList = ({ tasks, showAssignee }) => (
  <ul className="divide-y divide-[var(--border-color)]">
    {tasks.map((task) => (
      <li
        key={task._id}
        className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 first:pt-0 last:pb-0"
      >
        <div className="min-w-0 flex-1 basis-48">
          <p className="truncate text-sm font-medium">{task.title}</p>
          <p
            className={`mt-1 truncate text-xs ${
              isOverdue(task) ? "text-[var(--danger)]" : "text-[var(--text-muted)]"
            }`}
          >
            {showAssignee && `${task.assignedTo?.name || "Unassigned"} · `}
            {isOverdue(task) && "Overdue · "}
            {formatDate(task.dueDate)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <TaskPriorityBadge priority={task.priority} />
          <TaskStatusBadge status={task.status} />
        </div>
      </li>
    ))}
  </ul>
);

export default TaskSummaryList;
