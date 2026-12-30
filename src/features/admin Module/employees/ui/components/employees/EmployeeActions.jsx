import { Eye, Pencil, Trash2, UserCheck, UserX } from "lucide-react";

const ActionButton = ({ label, onClick, disabled, danger, children }) => (
  <button
    type="button"
    title={label}
    aria-label={label}
    onClick={onClick}
    disabled={disabled}
    className={`flex size-9 items-center justify-center rounded-lg text-[var(--text-muted)] transition disabled:cursor-not-allowed disabled:opacity-30 ${
      danger
        ? "enabled:hover:bg-[var(--danger)]/10 enabled:hover:text-[var(--danger)]"
        : "enabled:hover:bg-[var(--bg-hover)] enabled:hover:text-[var(--text-primary)]"
    }`}
  >
    {children}
  </button>
);

const EmployeeActions = ({
  employee,
  isOwnAccount,
  isUpdating,
  onView,
  onEdit,
  onToggleStatus,
  onDelete,
}) => {
  let isActive = employee.status === "active";

  return (
    <div className="flex items-center justify-end gap-1">
      <ActionButton label={`View ${employee.name}`} onClick={() => onView(employee)}>
        <Eye size={17} />
      </ActionButton>
      <ActionButton label={`Edit ${employee.name}`} onClick={() => onEdit(employee)}>
        <Pencil size={16} />
      </ActionButton>
      <ActionButton
        label={
          isOwnAccount
            ? "You can't deactivate your own account"
            : `${isActive ? "Deactivate" : "Activate"} ${employee.name}`
        }
        disabled={isOwnAccount || isUpdating}
        onClick={() => onToggleStatus(employee)}
      >
        {isActive ? <UserX size={17} /> : <UserCheck size={17} />}
      </ActionButton>
      <ActionButton
        danger
        label={
          isOwnAccount
            ? "You can't delete your own account"
            : `Delete ${employee.name}`
        }
        disabled={isOwnAccount}
        onClick={() => onDelete(employee)}
      >
        <Trash2 size={17} />
      </ActionButton>
    </div>
  );
};

export default EmployeeActions;
