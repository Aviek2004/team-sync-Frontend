import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Loader2, Pencil } from "lucide-react";
import EmployeeHeader from "../components/employees/EmployeeHeader";
import EmployeeStats from "../components/employees/EmployeeStats";
import SearchFilterBar from "../components/employees/SearchFilterBar";
import EmployeeTable from "../components/employees/EmployeeTable";
import EmployeeDetails from "../components/employees/EmployeeDetails";
import EmployeeForm from "../components/EmployeeForm";
import { useEmployee, useEmployeeMutations } from "../../hooks/useEmployees";
import { downloadEmployees } from "../../utils/exportEmployees";
import { addEmployee as setSignedInEmployee } from "../../../../auth/state/auth/authSlice";
import { useToast } from "../../../../../shared/hooks/useToast";
import { getErrorMessage } from "../../../../../shared/utils/errors";
import ConfirmModal from "../../../../../shared/ui/ConfirmModal";
import ErrorState from "../../../../../shared/ui/ErrorState";
import Modal from "../../../../../shared/ui/Modal";
import Pagination from "../../../../../shared/ui/Pagination";

const Employee = () => {
  let dispatch = useDispatch();
  let { employee: signedIn } = useSelector((store) => store.auth);
  let notify = useToast();
  let list = useEmployee();
  let { editEmployee, removeEmployee } = useEmployeeMutations();

  const [viewing, setViewing] = useState(null);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [isExporting, setIsExporting] = useState(false);

  const openEdit = (employee) => {
    editEmployee.reset();
    setViewing(null);
    setEditing(employee);
  };

  const handleEdit = (data) => {
    editEmployee.mutate(
      { empId: editing._id, data },
      {
        onSuccess: (updated) => {
          if (updated._id === signedIn._id) dispatch(setSignedInEmployee(updated));
          setEditing(null);
          notify("success", `${updated.name} was updated`);
        },
      },
    );
  };

  const handleToggleStatus = (employee) => {
    let status = employee.status === "active" ? "inactive" : "active";

    editEmployee.mutate(
      { empId: employee._id, data: { status } },
      {
        onSuccess: () => notify("success", `${employee.name} is now ${status}`),
        onError: (error) => notify("error", getErrorMessage(error)),
      },
    );
  };

  const handleDelete = () => {
    removeEmployee.mutate(deleting._id, {
      onSuccess: () => {
        notify("success", `${deleting.name} was deleted`);
        setDeleting(null);
      },
      onError: (error) => notify("error", getErrorMessage(error)),
    });
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      downloadEmployees(await list.getEmployeesForExport());
    } catch (error) {
      notify("error", getErrorMessage(error));
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-full bg-[var(--bg-main)] p-4 text-[var(--text-primary)] sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        <EmployeeHeader onExport={handleExport} isExporting={isExporting} />

        <EmployeeStats />

        <section className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)]">
          <SearchFilterBar
            filters={list.filters}
            handleSearchFilters={list.handleSearchFilters}
            onReset={list.resetFilters}
          />

          {list.isFetching && !list.isPending && (
            <div className="flex items-center gap-2 border-b border-[var(--border-color)] px-5 py-2 text-xs text-[var(--text-muted)]">
              <Loader2 size={14} className="animate-spin" />
              Refreshing employees...
            </div>
          )}

          {list.isPending ? (
            <div className="space-y-3 p-5">
              {[...Array(5)].map((_, index) => (
                <div
                  key={index}
                  className="h-14 animate-pulse rounded-xl bg-[var(--bg-main)]"
                />
              ))}
            </div>
          ) : list.isError ? (
            <ErrorState error={list.error} onRetry={list.refetch} />
          ) : (
            <>
              <EmployeeTable
                employees={list.data?.employees}
                ownId={signedIn?._id}
                updatingId={
                  editEmployee.isPending ? editEmployee.variables.empId : null
                }
                onView={setViewing}
                onEdit={openEdit}
                onToggleStatus={handleToggleStatus}
                onDelete={setDeleting}
              />
              <Pagination
                label="employees"
                pagination={list.data?.pagination}
                onPageChange={list.handlePageChange}
              />
            </>
          )}
        </section>
      </div>

      {viewing && (
        <EmployeeDetails
          employee={viewing}
          onClose={() => setViewing(null)}
          onEdit={openEdit}
        />
      )}

      {editing && (
        <Modal
          title="Edit Employee"
          subtitle={editing.email}
          icon={<Pencil size={22} />}
          onClose={() => setEditing(null)}
        >
          <EmployeeForm
            employee={editing}
            isOwnAccount={editing._id === signedIn?._id}
            mutation={editEmployee}
            submitLabel="Save Changes"
            pendingLabel="Saving..."
            onSubmit={handleEdit}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}

      {deleting && (
        <ConfirmModal
          title="Delete employee?"
          message={`${deleting.name}'s account will be deleted permanently. Their tasks stay in the system without an assignee. To only block access, deactivate them instead.`}
          confirmLabel="Delete employee"
          pendingLabel="Deleting..."
          isPending={removeEmployee.isPending}
          onConfirm={handleDelete}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
};

export default Employee;
