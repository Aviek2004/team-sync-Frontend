import { useState } from "react";
import { useSelector } from "react-redux";
import {
  FileCheck,
  FileClock,
  FileText,
  FileX,
  Files,
  Plus,
  RotateCcw,
  Search,
  Upload,
} from "lucide-react";
import DocumentForm from "./DocumentForm";
import DocumentTable from "./DocumentTable";
import { useDocumentMutations, useDocuments } from "../../hooks/useDocuments";
import { DOCUMENT_CATEGORIES, DOCUMENT_STATUSES } from "../../constants/documentConstants";
import StatCard from "../../../employees/ui/components/StatCard";
import { inputClass } from "../../../employees/constants/employeeConstants";
import { useToast } from "../../../../../shared/hooks/useToast";
import ConfirmModal from "../../../../../shared/ui/ConfirmModal";
import EmptyState from "../../../../../shared/ui/EmptyState";
import ErrorState from "../../../../../shared/ui/ErrorState";
import Modal from "../../../../../shared/ui/Modal";
import PageLoader from "../../../../../shared/ui/PageLoader";
import Pagination from "../../../../../shared/ui/Pagination";
import { getErrorMessage } from "../../../../../shared/utils/errors";

// used by admins for all documents and by employees for their own,
// the server decides which documents each of them gets
const DocumentWorkspace = ({ isAdmin = false }) => {
  let { employee } = useSelector((store) => store.auth);
  let notify = useToast();
  let list = useDocuments();
  let { upload, update, remove, download } = useDocumentMutations();

  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  let { data, filters } = list;
  let { statusCounts, categoryCounts } = data || {};
  let total = statusCounts && Object.values(statusCounts).reduce((sum, count) => sum + count, 0);
  let hasFilters = Boolean(filters.search || filters.category || filters.status);

  const notifyError = (error) => notify("error", getErrorMessage(error));

  const openUpload = () => {
    upload.reset();
    setIsUploadOpen(true);
  };

  const handleUpload = (values) =>
    upload.mutate(values, {
      onSuccess: () => {
        notify("success", isAdmin ? "Document uploaded" : "Document sent for review");
        setIsUploadOpen(false);
      },
    });

  const handleEdit = (values) =>
    update.mutate(
      { documentId: editing._id, ...values },
      {
        onSuccess: () => {
          notify("success", "Document updated");
          setEditing(null);
        },
      },
    );

  const handleReview = (document, status) =>
    update.mutate(
      { documentId: document._id, status },
      {
        onSuccess: () => notify("success", `${document.name} is ${status.toLowerCase()}`),
        onError: notifyError,
      },
    );

  const handleDelete = () =>
    remove.mutate(deleting._id, {
      onSuccess: () => {
        notify("success", "Document deleted");
        setDeleting(null);
      },
      onError: notifyError,
    });

  return (
    <div className="min-h-full p-4 text-[var(--text-primary)] sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-sm text-[var(--text-muted)]">
              {isAdmin ? "Admin" : "Employee"} /{" "}
              <span className="text-[var(--accent)]">Documents</span>
            </p>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {isAdmin ? "Document Management" : "My Documents"}
            </h1>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {isAdmin
                ? "Organize, manage and review employee documents in one place."
                : "Upload your documents and follow their approval. Only you and the administrators can open them."}
            </p>
          </div>

          <button
            type="button"
            onClick={openUpload}
            className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)]"
          >
            <Plus size={18} />
            Upload Document
          </button>
        </header>

        <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
          <StatCard title="Total Documents" value={total} icon={<Files size={21} />} />
          <StatCard
            title="Approved"
            value={statusCounts?.Approved}
            icon={<FileCheck size={21} />}
            color="bg-emerald-500/10 text-emerald-500"
          />
          <StatCard
            title="Pending Review"
            value={statusCounts?.Pending}
            icon={<FileClock size={21} />}
            color="bg-amber-500/10 text-amber-500"
          />
          <StatCard
            title="Rejected"
            value={statusCounts?.Rejected}
            icon={<FileX size={21} />}
            color="bg-red-500/10 text-red-500"
          />
        </div>

        {isAdmin && categoryCounts && (
          <section aria-label="Categories" className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-7">
            {DOCUMENT_CATEGORIES.map((category) => {
              let isActive = filters.category === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => list.setFilter("category", isActive ? "" : category)}
                  className={`rounded-xl border p-4 text-left transition ${
                    isActive
                      ? "border-[var(--accent)] bg-[var(--hover-bg)]"
                      : "border-[var(--border-color)] hover:bg-[var(--bg-hover)]"
                  }`}
                >
                  <span className="flex items-center justify-between">
                    <FileText size={19} className="text-[var(--accent)]" />
                    <span className="text-lg font-bold">{categoryCounts[category]}</span>
                  </span>
                  <span className="mt-2 block text-xs font-medium text-[var(--text-secondary)]">
                    {category}
                  </span>
                </button>
              );
            })}
          </section>
        )}

        <section className="overflow-hidden rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)]">
          <div className="flex flex-col gap-3 border-b border-[var(--border-color)] p-5 xl:flex-row xl:items-center">
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />
              <input
                type="search"
                aria-label="Search documents"
                placeholder={isAdmin ? "Search by document or employee..." : "Search by name..."}
                value={filters.search}
                onChange={(e) => list.setFilter("search", e.target.value)}
                className={`${inputClass} pl-11`}
              />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 xl:w-[520px]">
              <select
                aria-label="Filter by category"
                value={filters.category}
                onChange={(e) => list.setFilter("category", e.target.value)}
                className={inputClass}
              >
                <option value="">All Categories</option>
                {DOCUMENT_CATEGORIES.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
              <select
                aria-label="Filter by status"
                value={filters.status}
                onChange={(e) => list.setFilter("status", e.target.value)}
                className={inputClass}
              >
                <option value="">All Status</option>
                {DOCUMENT_STATUSES.map((status) => (
                  <option key={status}>{status}</option>
                ))}
              </select>
              <select
                aria-label="Sort"
                value={filters.sort}
                onChange={(e) => list.setFilter("sort", e.target.value)}
                className={inputClass}
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="name">Name A-Z</option>
              </select>
            </div>
            {hasFilters && (
              <button
                type="button"
                onClick={list.resetFilters}
                className="flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-muted)] transition hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]"
              >
                <RotateCcw size={15} />
                Clear
              </button>
            )}
          </div>

          {list.isPending ? (
            <PageLoader />
          ) : list.isError ? (
            <ErrorState error={list.error} onRetry={list.refetch} />
          ) : data.documents.length ? (
            <>
              <DocumentTable
                documents={data.documents}
                isAdmin={isAdmin}
                ownId={employee?._id}
                downloadingId={download.isPending ? download.variables._id : null}
                isUpdating={update.isPending}
                onDownload={(document) => download.mutate(document, { onError: notifyError })}
                onReview={handleReview}
                onEdit={(document) => {
                  update.reset();
                  setEditing(document);
                }}
                onDelete={setDeleting}
              />
              <Pagination
                label="documents"
                pagination={data.pagination}
                onPageChange={list.setPage}
              />
            </>
          ) : (
            <EmptyState
              icon={<Files size={26} />}
              title={hasFilters ? "No documents found" : "No documents yet"}
              message={
                hasFilters
                  ? "Try another search or clear the filters."
                  : "Uploaded documents appear here."
              }
            />
          )}
        </section>
      </div>

      {isUploadOpen && (
        <Modal
          title="Upload Document"
          subtitle={isAdmin ? "Add a document for an employee" : "An administrator will review it"}
          icon={<Upload size={22} />}
          onClose={() => !upload.isPending && setIsUploadOpen(false)}
        >
          <DocumentForm
            isAdmin={isAdmin}
            mutation={upload}
            onSubmit={handleUpload}
            onCancel={() => !upload.isPending && setIsUploadOpen(false)}
          />
        </Modal>
      )}

      {editing && (
        <Modal
          title="Edit Document"
          subtitle={editing.employee?.name}
          icon={<FileText size={22} />}
          onClose={() => setEditing(null)}
        >
          <DocumentForm
            document={editing}
            isAdmin={isAdmin}
            mutation={update}
            onSubmit={handleEdit}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}

      {deleting && (
        <ConfirmModal
          title="Delete document?"
          message={`"${deleting.name}" and its file will be deleted permanently.`}
          confirmLabel="Delete document"
          pendingLabel="Deleting..."
          isPending={remove.isPending}
          onConfirm={handleDelete}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
};

export default DocumentWorkspace;
