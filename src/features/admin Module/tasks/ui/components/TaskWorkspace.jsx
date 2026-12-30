import { useState } from "react";
import { useSelector } from "react-redux";
import { Loader2 } from "lucide-react";
import {
  useKanbanTasks,
  useTaskAnalytics,
  useTaskList,
  useTaskMutations,
} from "../../hooks/useTasks";
import { useAssignableEmployees } from "../../../employees/hooks/useEmployees";
import { getStatusLabel } from "../../utils/taskHelpers";
import { getErrorMessage } from "../../../../../shared/utils/errors";
import { useToast } from "../../../../../shared/hooks/useToast";
import ConfirmModal from "../../../../../shared/ui/ConfirmModal";
import ErrorState from "../../../../../shared/ui/ErrorState";
import Pagination from "../../../../../shared/ui/Pagination";
import TaskHeader from "./TaskHeader";
import TaskStats from "./TaskStats";
import TaskFilters from "./TaskFilters";
import TaskTable from "./TaskTable";
import KanbanBoard from "./KanbanBoard";
import CreateTaskModal from "./CreateTaskModal";
import AssignTaskModal from "./AssignTaskModal";
import TaskDetailsModal from "./TaskDetailsModal";

// shared by the admin Task page and the employee MyTask page —
// the backend already scopes tasks to the logged in employee
const TaskWorkspace = () => {
  let { employee } = useSelector((store) => store.auth);
  let isAdmin = employee?.role === "admin";

  const [view, setView] = useState("list");
  const [showCreate, setShowCreate] = useState(false);
  const [assigningTask, setAssigningTask] = useState(null);
  const [viewingTask, setViewingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  let notify = useToast();

  let list = useTaskList();
  let analytics = useTaskAnalytics();
  let kanban = useKanbanTasks(view === "board");
  let employeesQuery = useAssignableEmployees(isAdmin);
  let { createTask, updateStatus, assignTask, deleteTask } = useTaskMutations();

  let employees = employeesQuery.data?.employees || [];

  const handleStatusChange = (task, status) => {
    if (task.status === status || updateStatus.isPending) return;

    updateStatus.mutate(
      { taskId: task._id, status },
      {
        onSuccess: () =>
          notify("success", `"${task.title}" moved to ${getStatusLabel(status)}`),
        onError: (error) => notify("error", getErrorMessage(error)),
      },
    );
  };

  const openDelete = (task) => {
    setViewingTask(null);
    setDeletingTask(task);
  };

  const handleDelete = () => {
    deleteTask.mutate(deletingTask._id, {
      onSuccess: () => {
        setDeletingTask(null);
        notify("success", "Task deleted");
      },
      onError: (error) => notify("error", getErrorMessage(error)),
    });
  };

  const openCreate = () => {
    createTask.reset();
    setShowCreate(true);
  };

  const openAssign = (task) => {
    assignTask.reset();
    setViewingTask(null);
    setAssigningTask(task);
  };

  let pendingStatusId = updateStatus.isPending
    ? updateStatus.variables?.taskId
    : null;

  return (
    <div className="min-h-full bg-[var(--bg-main)] p-4 text-[var(--text-primary)] transition-colors duration-300 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        {/* HEADER */}
        <TaskHeader
          isAdmin={isAdmin}
          view={view}
          onViewChange={setView}
          onCreate={openCreate}
        />

        {/* ANALYTICS */}
        {!analytics.isError && (
          <TaskStats analytics={analytics.data} isPending={analytics.isPending} />
        )}

        {/* LIST VIEW */}
        {view === "list" && (
          <section className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)] shadow-[var(--shadow-md)]">
            <TaskFilters
              filters={list.filters}
              onFilterChange={list.handleFilterChange}
              onReset={list.resetFilters}
              isAdmin={isAdmin}
              employees={employees}
            />

            {list.isFetching && !list.isPending && (
              <div className="flex items-center gap-2 border-b border-[var(--border-color)] px-5 py-2 text-xs text-[var(--text-muted)]">
                <Loader2 size={14} className="animate-spin" />
                Refreshing tasks...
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
                <TaskTable
                  tasks={list.data?.tasks}
                  isAdmin={isAdmin}
                  employees={employees}
                  pendingStatusId={pendingStatusId}
                  onView={setViewingTask}
                  onAssign={openAssign}
                  onDelete={openDelete}
                  onStatusChange={handleStatusChange}
                />
                <Pagination
                  label="tasks"
                  pagination={list.data?.pagination}
                  onPageChange={list.handlePageChange}
                />
              </>
            )}
          </section>
        )}

        {/* BOARD VIEW */}
        {view === "board" &&
          (kanban.isError ? (
            <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)]">
              <ErrorState error={kanban.error} onRetry={kanban.refetch} />
            </div>
          ) : (
            <KanbanBoard
              board={kanban.data}
              isPending={kanban.isPending}
              employees={employees}
              onView={setViewingTask}
              onStatusChange={handleStatusChange}
            />
          ))}
      </div>

      {/* MODALS */}
      {showCreate && isAdmin && (
        <CreateTaskModal
          employees={employees}
          isLoadingEmployees={employeesQuery.isPending}
          createTask={createTask}
          onClose={() => setShowCreate(false)}
          onCreated={(task) => {
            setShowCreate(false);
            notify("success", `Task "${task?.title || ""}" created`);
          }}
        />
      )}

      {assigningTask && isAdmin && (
        <AssignTaskModal
          task={assigningTask}
          employees={employees}
          assignTask={assignTask}
          onClose={() => setAssigningTask(null)}
          onAssigned={(assignee) => {
            setAssigningTask(null);
            notify("success", `Task assigned to ${assignee?.name || "employee"}`);
          }}
        />
      )}

      {viewingTask && (
        <TaskDetailsModal
          task={viewingTask}
          isAdmin={isAdmin}
          employees={employees}
          isUpdatingStatus={pendingStatusId === viewingTask._id}
          onClose={() => setViewingTask(null)}
          onStatusChange={handleStatusChange}
          onAssign={openAssign}
          onDelete={openDelete}
        />
      )}

      {deletingTask && (
        <ConfirmModal
          title="Delete task?"
          message={`"${deletingTask.title}" will be deleted permanently.`}
          confirmLabel="Delete task"
          pendingLabel="Deleting..."
          isPending={deleteTask.isPending}
          onConfirm={handleDelete}
          onClose={() => setDeletingTask(null)}
        />
      )}
    </div>
  );
};

export default TaskWorkspace;
