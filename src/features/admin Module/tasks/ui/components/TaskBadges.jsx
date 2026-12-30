import { Flag } from "lucide-react";
import { PRIORITY_STYLES, STATUS_STYLES } from "../../constants/taskConstants";
import Avatar from "../../../../../shared/ui/Avatar";
import { getPriorityLabel, getStatusLabel } from "../../utils/taskHelpers";

export const TaskStatusBadge = ({ status }) => (
  <span
    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
      STATUS_STYLES[status] || STATUS_STYLES.todo
    }`}
  >
    <span className="size-1.5 rounded-full bg-current" />
    {getStatusLabel(status)}
  </span>
);

export const TaskPriorityBadge = ({ priority }) => {
  if (!priority) return null;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
        PRIORITY_STYLES[priority] || PRIORITY_STYLES.medium
      }`}
    >
      <Flag size={12} />
      {getPriorityLabel(priority)}
    </span>
  );
};

export const AssigneeAvatar = ({ assignee, size = "md", showName = true }) => {
  if (!assignee) {
    return (
      <span className="text-sm text-[var(--text-muted)]">Unassigned</span>
    );
  }

  return (
    <div className="flex min-w-0 items-center gap-3">
      <Avatar name={assignee.name} src={assignee.avatar} size={size} />

      {showName && (
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-[var(--text-primary)]">
            {assignee.name}
          </p>
          {assignee.email && (
            <p className="truncate text-xs text-[var(--text-muted)]">
              {assignee.email}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
