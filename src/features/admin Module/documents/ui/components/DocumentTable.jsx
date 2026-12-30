import {
  Check,
  Download,
  FileImage,
  FileSpreadsheet,
  FileText,
  Pencil,
  Trash2,
  X,
} from "lucide-react";
import DocumentStatus from "./DocumentStatus";
import { formatSize } from "../../constants/documentConstants";
import { formatDate } from "../../../../../shared/utils/format";

const FILE_STYLES = {
  PDF: [FileText, "text-red-400 bg-red-500/10"],
  DOC: [FileText, "text-blue-400 bg-blue-500/10"],
  XLS: [FileSpreadsheet, "text-emerald-400 bg-emerald-500/10"],
  PNG: [FileImage, "text-violet-400 bg-violet-500/10"],
  JPG: [FileImage, "text-violet-400 bg-violet-500/10"],
};

const FileIcon = ({ type }) => {
  // DOCX, XLSX and JPEG look like DOC, XLS and JPG
  let [Icon, style] = FILE_STYLES[type === "JPEG" ? "JPG" : type.slice(0, 3)] || FILE_STYLES.DOC;
  return (
    <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${style}`}>
      <Icon size={20} />
    </span>
  );
};

const Action = ({ label, icon, danger, ...props }) => (
  <button
    type="button"
    aria-label={label}
    title={label}
    className={`rounded-lg p-2 text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)] disabled:cursor-wait disabled:opacity-40 ${
      danger ? "hover:text-[var(--danger)]" : "hover:text-[var(--text-primary)]"
    }`}
    {...props}
  >
    {icon}
  </button>
);

const DocumentTable = ({
  documents,
  isAdmin,
  ownId,
  downloadingId,
  isUpdating,
  onDownload,
  onReview,
  onEdit,
  onDelete,
}) => (
  <div className="overflow-x-auto">
    <table className="w-full min-w-[860px] text-left text-sm">
      <thead className="bg-[var(--bg-main)] text-xs uppercase tracking-wider text-[var(--text-secondary)]">
        <tr>
          <th className="px-5 py-4 font-semibold">Document</th>
          {isAdmin && <th className="px-5 py-4 font-semibold">Employee</th>}
          <th className="px-5 py-4 font-semibold">Category</th>
          <th className="px-5 py-4 font-semibold">Uploaded</th>
          <th className="px-5 py-4 font-semibold">Status</th>
          <th className="px-5 py-4 text-right font-semibold">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-[var(--border-color)]">
        {documents.map((document) => (
          <tr key={document._id} className="hover:bg-[var(--bg-hover)]">
            <td className="px-5 py-4">
              <div className="flex items-center gap-3">
                <FileIcon type={document.type} />
                <div className="min-w-0">
                  <p title={document.name} className="max-w-60 truncate font-semibold">
                    {document.name}
                  </p>
                  <p
                    title={document.description}
                    className="max-w-60 truncate text-xs text-[var(--text-muted)]"
                  >
                    {document.type} · {formatSize(document.size)}
                    {document.description && ` · ${document.description}`}
                  </p>
                </div>
              </div>
            </td>
            {isAdmin && (
              <td className="px-5 py-4">
                <p>{document.employee?.name || "Former employee"}</p>
                <p className="text-xs text-[var(--text-muted)]">{document.employee?.email}</p>
              </td>
            )}
            <td className="px-5 py-4">{document.category}</td>
            <td className="px-5 py-4 text-[var(--text-secondary)]">
              {formatDate(document.createdAt)}
            </td>
            <td className="px-5 py-4">
              <DocumentStatus status={document.status} />
            </td>
            <td className="px-5 py-4">
              <div className="flex justify-end gap-1">
                {isAdmin && document.status === "Pending" && (
                  <>
                    <Action
                      label={`Approve ${document.name}`}
                      icon={<Check size={17} />}
                      disabled={isUpdating}
                      onClick={() => onReview(document, "Approved")}
                    />
                    <Action
                      label={`Reject ${document.name}`}
                      icon={<X size={17} />}
                      disabled={isUpdating}
                      onClick={() => onReview(document, "Rejected")}
                    />
                  </>
                )}
                <Action
                  label={`Download ${document.name}`}
                  icon={<Download size={17} />}
                  disabled={downloadingId === document._id}
                  onClick={() => onDownload(document)}
                />
                {isAdmin && (
                  <Action
                    label={`Edit ${document.name}`}
                    icon={<Pencil size={17} />}
                    onClick={() => onEdit(document)}
                  />
                )}
                {/* the server refuses the rest for employees */}
                {(isAdmin ||
                  (document.status === "Pending" && document.uploadedBy === ownId)) && (
                  <Action
                    danger
                    label={`Delete ${document.name}`}
                    icon={<Trash2 size={17} />}
                    onClick={() => onDelete(document)}
                  />
                )}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default DocumentTable;
