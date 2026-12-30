import { Building2, UserPlus } from "lucide-react";
import Avatar from "../../../../../shared/ui/Avatar";
import Modal from "../../../../../shared/ui/Modal";
import { formatDate } from "../../../../../shared/utils/format";

const Person = ({ person, note }) => (
  <div className="flex min-w-0 items-center gap-3">
    <Avatar name={person.name} src={person.avatar} />
    <div className="min-w-0 flex-1">
      <p className="truncate text-sm font-medium">{person.name}</p>
      <p className="truncate text-xs text-[var(--text-muted)]">{person.email}</p>
    </div>
    {note && (
      <span className="shrink-0 text-xs capitalize text-[var(--text-muted)]">{note}</span>
    )}
  </div>
);

const DepartmentDetails = ({ department, onClose, onAddMembers }) => {
  let members = department.employees || [];

  return (
    <Modal
      title={department.name}
      subtitle={`Created ${formatDate(department.createdAt)}`}
      icon={<Building2 size={24} />}
      width="max-w-lg"
      onClose={onClose}
    >
      <div className="space-y-6 p-5 sm:p-6">
        <p className="whitespace-pre-line break-words text-sm leading-6 text-[var(--text-secondary)]">
          {department.description || "No description provided for this department."}
        </p>

        <div>
          <h3 className="mb-3 text-sm font-semibold">Manager</h3>
          {department.manager ? (
            <Person person={department.manager} />
          ) : (
            <p className="text-sm text-[var(--text-muted)]">Not assigned</p>
          )}
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold">Members ({members.length})</h3>
          {members.length ? (
            <ul className="max-h-64 space-y-3 overflow-y-auto pr-1">
              {members.map((member) => (
                <li key={member._id}>
                  <Person person={member} note={member.role} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[var(--text-muted)]">No members yet.</p>
          )}
        </div>

        <button
          type="button"
          onClick={() => onAddMembers(department)}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--tertiary)] py-3 text-sm font-semibold text-[var(--bg-surface)] transition hover:brightness-110"
        >
          <UserPlus size={17} />
          Add members
        </button>
      </div>
    </Modal>
  );
};

export default DepartmentDetails;
