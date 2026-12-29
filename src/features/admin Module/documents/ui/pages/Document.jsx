
import React, { useMemo, useRef, useState } from "react";
import {
  FileText,
  FileImage,
  FileSpreadsheet,
  File,
  Files,
  CheckCircle2,
  Clock3,
  XCircle,
  Search,
  Plus,
  Upload,
  Download,
  Eye,
  Pencil,
  Trash2,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  X,
  FolderOpen,
  CalendarDays,
  UserRound,
  Building2,
  Filter,
  RotateCcw,
  FileCheck,
  FileClock,
  HardDrive,
} from "lucide-react";

// --------------------------------------------------
// SAMPLE DOCUMENT DATA
// Replace this with your GET API response.
// --------------------------------------------------

const initialDocuments = [
  {
    id: 1,
    name: "Employee_Agreement.pdf",
    employee: "Sarah Johnson",
    employeeId: "EMP001",
    category: "Employment",
    type: "PDF",
    size: 245760,
    uploadedAt: "2026-11-15",
    status: "Approved",
    description: "Employment agreement document.",
    url: null,
  },
  {
    id: 2,
    name: "Identity_Proof.pdf",
    employee: "Alex Morgan",
    employeeId: "EMP002",
    category: "Identity",
    type: "PDF",
    size: 512000,
    uploadedAt: "2026-11-18",
    status: "Pending",
    description: "Employee identity verification.",
    url: null,
  },
  {
    id: 3,
    name: "Experience_Letter.pdf",
    employee: "Elena Rodriguez",
    employeeId: "EMP003",
    category: "Employment",
    type: "PDF",
    size: 180000,
    uploadedAt: "2026-11-20",
    status: "Approved",
    description: "Previous employment experience letter.",
    url: null,
  },
  {
    id: 4,
    name: "Salary_Slip_November.pdf",
    employee: "Marcus Lee",
    employeeId: "EMP004",
    category: "Payroll",
    type: "PDF",
    size: 320000,
    uploadedAt: "2026-11-22",
    status: "Pending",
    description: "November salary slip.",
    url: null,
  },
  {
    id: 5,
    name: "Profile_Photo.png",
    employee: "Priya Sharma",
    employeeId: "EMP005",
    category: "Personal",
    type: "PNG",
    size: 150000,
    uploadedAt: "2026-11-23",
    status: "Approved",
    description: "Employee profile photograph.",
    url: null,
  },
  {
    id: 6,
    name: "Resignation_Letter.pdf",
    employee: "Rahul Verma",
    employeeId: "EMP006",
    category: "Employment",
    type: "PDF",
    size: 290000,
    uploadedAt: "2026-11-24",
    status: "Rejected",
    description: "Resignation letter submitted for review.",
    url: null,
  },
  {
    id: 7,
    name: "Bank_Details.pdf",
    employee: "Ananya Das",
    employeeId: "EMP007",
    category: "Financial",
    type: "PDF",
    size: 210000,
    uploadedAt: "2026-11-25",
    status: "Approved",
    description: "Employee bank account details.",
    url: null,
  },
  {
    id: 8,
    name: "NDA_Agreement.pdf",
    employee: "David Wilson",
    employeeId: "EMP008",
    category: "Legal",
    type: "PDF",
    size: 410000,
    uploadedAt: "2026-11-27",
    status: "Pending",
    description: "Non-disclosure agreement.",
    url: null,
  },
];

const categories = [
  "All Categories",
  "Employment",
  "Identity",
  "Payroll",
  "Personal",
  "Financial",
  "Legal",
  "Other",
];

const statusOptions = [
  "All Status",
  "Approved",
  "Pending",
  "Rejected",
];

const emptyForm = {
  name: "",
  employee: "",
  employeeId: "",
  category: "",
  status: "Pending",
  description: "",
};

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

const formatSize = (bytes) => {
  if (!bytes) return "—";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024)
    return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
};

const getFileIcon = (type) => {
  switch (type?.toUpperCase()) {
    case "PDF":
      return FileText;
    case "PNG":
    case "JPG":
    case "JPEG":
      return FileImage;
    case "XLS":
    case "XLSX":
    case "CSV":
      return FileSpreadsheet;
    default:
      return File;
  }
};

const getFileColor = (type) => {
  switch (type?.toUpperCase()) {
    case "PDF":
      return "text-red-400 bg-red-500/10";
    case "PNG":
    case "JPG":
    case "JPEG":
      return "text-violet-400 bg-violet-500/10";
    case "XLS":
    case "XLSX":
    case "CSV":
      return "text-emerald-400 bg-emerald-500/10";
    case "DOC":
    case "DOCX":
      return "text-blue-400 bg-blue-500/10";
    default:
      return "text-[var(--text-secondary)] bg-[var(--bg-hover)]";
  }
};

// --------------------------------------------------
// REUSABLE CARD
// --------------------------------------------------

function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-xl border border-[var(--border-color)] ${className}`}
    >
      {children}
    </div>
  );
}

// --------------------------------------------------
// STATUS BADGE
// --------------------------------------------------

function StatusBadge({ status }) {
  const styles = {
    Approved: "bg-emerald-500/10 text-emerald-500",
    Pending: "bg-amber-500/10 text-amber-500",
    Rejected: "bg-red-500/10 text-red-500",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
        styles[status] ||
        "bg-[var(--bg-hover)] text-[var(--text-secondary)]"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

// --------------------------------------------------
// DOCUMENT STATISTICS
// --------------------------------------------------

function DocumentStats({ documents }) {
  const stats = [
    {
      title: "Total Documents",
      value: documents.length,
      icon: Files,
      color: "text-[var(--accent)]",
      bg: "bg-[var(--accent)]/10",
    },
    {
      title: "Approved Documents",
      value: documents.filter(
        (d) => d.status === "Approved"
      ).length,
      icon: FileCheck,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Pending Review",
      value: documents.filter(
        (d) => d.status === "Pending"
      ).length,
      icon: FileClock,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
    },
    {
      title: "Rejected Documents",
      value: documents.filter(
        (d) => d.status === "Rejected"
      ).length,
      icon: XCircle,
      color: "text-red-500",
      bg: "bg-red-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <Card
            key={item.title}
            className="p-5 transition duration-200 hover:-translate-y-1 hover:shadow-[var(--shadow-md)]"
          >
            <div className="flex items-center justify-between">
              <div className={`rounded-lg p-3 ${item.bg} ${item.color}`}>
                <Icon size={22} />
              </div>

              <MoreHorizontal
                size={20}
                className="text-[var(--text-muted)]"
              />
            </div>

            <p className="mt-5 text-sm text-[var(--text-secondary)]">
              {item.title}
            </p>

            <h3 className="mt-1 text-3xl font-bold">
              {String(item.value).padStart(2, "0")}
            </h3>
          </Card>
        );
      })}
    </div>
  );
}

// --------------------------------------------------
// DOCUMENT UPLOAD MODAL
// --------------------------------------------------

function DocumentModal({
  open,
  onClose,
  onSave,
  document,
}) {
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");

  const fileRef = useRef(null);

  React.useEffect(() => {
    if (open) {
      setForm(
        document
          ? {
              name: document.name,
              employee: document.employee,
              employeeId: document.employeeId,
              category: document.category,
              status: document.status,
              description: document.description || "",
            }
          : emptyForm
      );

      setFile(null);
      setError("");
    }
  }, [open, document]);

  if (!open) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFile = (selectedFile) => {
    if (!selectedFile) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "image/png",
      "image/jpeg",
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError("Please select a PDF, DOC, DOCX, XLS, XLSX, PNG or JPG file.");
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10 MB.");
      return;
    }

    setError("");
    setFile(selectedFile);

    setForm((prev) => ({
      ...prev,
      name: selectedFile.name,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!document && !file) {
      setError("Please upload a document.");
      return;
    }

    onSave(form, file);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-color)] bg-[var(--bg-card)] shadow-2xl">

        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--border-color)] bg-[var(--bg-card)] px-6 py-5">
          <div>
            <h2 className="text-xl font-bold">
              {document ? "Edit Document" : "Upload Document"}
            </h2>

            <p className="mt-1 text-xs text-[var(--text-muted)]">
              Add employee documents to your repository.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-[var(--bg-hover)]"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-6">

          {/* Upload area */}
          {!document && (
            <div
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleFile(e.dataTransfer.files?.[0]);
              }}
              className="cursor-pointer rounded-xl border-2 border-dashed border-[var(--border-color)] bg-[var(--bg-input)] p-8 text-center transition hover:border-[var(--accent)] hover:bg-[var(--hover-bg)]"
            >
              <input
                ref={fileRef}
                type="file"
                accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg,.jpeg"
                hidden
                onChange={(e) => handleFile(e.target.files?.[0])}
              />

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)]">
                <Upload size={27} />
              </div>

              <h3 className="mt-4 text-sm font-semibold">
                {file ? file.name : "Click or drag and drop your file"}
              </h3>

              <p className="mt-2 text-xs text-[var(--text-muted)]">
                PDF, DOC, DOCX, XLS, XLSX, PNG, JPG (Max 10 MB)
              </p>

              {file && (
                <p className="mt-2 text-xs text-emerald-500">
                  {formatSize(file.size)} selected
                </p>
              )}
            </div>
          )}

          {error && (
            <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-500">
              {error}
            </p>
          )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FormField label="Document Name" required>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter document name"
                required
                className="document-input"
              />
            </FormField>

            <FormField label="Employee Name" required>
              <input
                name="employee"
                value={form.employee}
                onChange={handleChange}
                placeholder="Enter employee name"
                required
                className="document-input"
              />
            </FormField>

            <FormField label="Employee ID" required>
              <input
                name="employeeId"
                value={form.employeeId}
                onChange={handleChange}
                placeholder="EMP001"
                required
                className="document-input"
              />
            </FormField>

            <FormField label="Document Category" required>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                className="document-input"
              >
                <option value="">Select category</option>
                {categories.slice(1).map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField label="Approval Status">
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="document-input"
              >
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </FormField>

            <FormField label="Description">
              <input
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Enter description"
                className="document-input"
              />
            </FormField>
          </div>

          <div className="flex flex-col-reverse justify-end gap-3 border-t border-[var(--border-color)] pt-5 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[var(--border-color)] px-5 py-2.5 text-sm font-medium hover:bg-[var(--bg-hover)]"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
            >
              <Upload size={16} />
              {document ? "Save Changes" : "Upload Document"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// --------------------------------------------------
// REUSABLE FORM FIELD
// --------------------------------------------------

function FormField({ label, required, children }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-[var(--text-secondary)]">
        {label}
        {required && <span className="ml-1 text-red-500">*</span>}
      </span>

      {children}
    </label>
  );
}

// --------------------------------------------------
// DOCUMENT DETAILS MODAL
// --------------------------------------------------

function DocumentDetails({ document, onClose, onEdit }) {
  if (!document) return null;

  const Icon = getFileIcon(document.type);

  const downloadFile = () => {
    if (!document.url) {
      alert("This is sample data. Upload a real file to download it.");
      return;
    }

    const link = document.url;
    const a = document.createElement("a");
    a.href = link;
    a.download = document.name;
    a.click();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <Card className="w-full max-w-lg overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--border-color)] p-5">
          <h2 className="text-lg font-bold">Document Details</h2>

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-[var(--bg-hover)]"
          >
            <X size={19} />
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-4">
            <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${getFileColor(document.type)}`}>
              <Icon size={30} />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="break-all text-base font-bold">
                {document.name}
              </h3>

              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {document.type} · {formatSize(document.size)}
              </p>

              <div className="mt-2">
                <StatusBadge status={document.status} />
              </div>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {[
              ["Employee", document.employee],
              ["Employee ID", document.employeeId],
              ["Category", document.category],
              ["Uploaded On", formatDate(document.uploadedAt)],
              ["Description", document.description || "—"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex flex-wrap justify-between gap-2 border-b border-[var(--border-color)] pb-3 text-sm"
              >
                <span className="text-[var(--text-muted)]">{label}</span>
                <span className="max-w-[65%] break-words text-right font-medium">
                  {value}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            <button
              onClick={() => onEdit(document)}
              className="flex items-center justify-center gap-2 rounded-lg border border-[var(--border-color)] py-3 text-sm font-semibold hover:bg-[var(--bg-hover)]"
            >
              <Pencil size={16} />
              Edit
            </button>

            <button
              onClick={downloadFile}
              className="flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] py-3 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
            >
              <Download size={16} />
              Download
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}

// --------------------------------------------------
// DOCUMENT ROW
// --------------------------------------------------

function DocumentRow({
  document,
  onView,
  onEdit,
  onDelete,
  onDownload,
  openMenu,
  setOpenMenu,
}) {
  const Icon = getFileIcon(document.type);

  return (
    <tr className="transition hover:bg-[var(--bg-hover)]/40">
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${getFileColor(document.type)}`}>
            <Icon size={20} />
          </div>

          <div className="min-w-0">
            <p className="max-w-[240px] truncate text-sm font-semibold">
              {document.name}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {document.type} · {formatSize(document.size)}
            </p>
          </div>
        </div>
      </td>

      <td className="px-4 py-4">
        <div>
          <p className="text-sm font-medium">{document.employee}</p>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {document.employeeId}
          </p>
        </div>
      </td>

      <td className="px-4 py-4">
        <span className="rounded-lg bg-[var(--bg-hover)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
          {document.category}
        </span>
      </td>

      <td className="px-4 py-4 text-sm text-[var(--text-secondary)]">
        {formatDate(document.uploadedAt)}
      </td>

      <td className="px-4 py-4">
        <StatusBadge status={document.status} />
      </td>

      <td className="px-4 py-4">
        <div className="relative flex justify-end">
          <button
            onClick={() =>
              setOpenMenu(openMenu === document.id ? null : document.id)
            }
            className="rounded-lg p-2 text-[var(--text-secondary)] hover:bg-[var(--bg-hover)]"
          >
            <MoreHorizontal size={19} />
          </button>

          {openMenu === document.id && (
            <div className="absolute right-8 top-0 z-20 w-44 rounded-xl border border-[var(--border-color)] bg-[var(--bg-card)] p-1.5 shadow-xl">
              <button
                onClick={() => {
                  onView(document);
                  setOpenMenu(null);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm hover:bg-[var(--bg-hover)]"
              >
                <Eye size={15} />
                View Details
              </button>

              <button
                onClick={() => {
                  onDownload(document);
                  setOpenMenu(null);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm hover:bg-[var(--bg-hover)]"
              >
                <Download size={15} />
                Download
              </button>

              <button
                onClick={() => {
                  onEdit(document);
                  setOpenMenu(null);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm hover:bg-[var(--bg-hover)]"
              >
                <Pencil size={15} />
                Edit Details
              </button>

              <div className="my-1 border-t border-[var(--border-color)]" />

              <button
                onClick={() => {
                  onDelete(document);
                  setOpenMenu(null);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-red-500 hover:bg-red-500/10"
              >
                <Trash2 size={15} />
                Delete
              </button>
            </div>
          )}
        </div>
      </td>
    </tr>
  );
}

// --------------------------------------------------
// MAIN DOCUMENT PAGE
// --------------------------------------------------

export default function Document() {
  const [documents, setDocuments] = useState(initialDocuments);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] =
    useState("All Categories");
  const [statusFilter, setStatusFilter] =
    useState("All Status");
  const [sortOrder, setSortOrder] = useState("newest");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingDocument, setEditingDocument] = useState(null);
  const [selectedDocument, setSelectedDocument] = useState(null);

  const [openMenu, setOpenMenu] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 6;

  // ------------------------------------------------
  // SEARCH, FILTER AND SORT
  // ------------------------------------------------

  const filteredDocuments = useMemo(() => {
    let result = documents.filter((doc) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        doc.name.toLowerCase().includes(searchValue) ||
        doc.employee.toLowerCase().includes(searchValue) ||
        doc.employeeId.toLowerCase().includes(searchValue);

      const matchesCategory =
        categoryFilter === "All Categories" ||
        doc.category === categoryFilter;

      const matchesStatus =
        statusFilter === "All Status" ||
        doc.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });

    result = [...result].sort((a, b) => {
      if (sortOrder === "newest") {
        return new Date(b.uploadedAt) - new Date(a.uploadedAt);
      }

      if (sortOrder === "oldest") {
        return new Date(a.uploadedAt) - new Date(b.uploadedAt);
      }

      return a.name.localeCompare(b.name);
    });

    return result;
  }, [
    documents,
    search,
    categoryFilter,
    statusFilter,
    sortOrder,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredDocuments.length / pageSize)
  );

  const paginatedDocuments = filteredDocuments.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  React.useEffect(() => {
    setCurrentPage(1);
  }, [search, categoryFilter, statusFilter, sortOrder]);

  React.useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  // ------------------------------------------------
  // UPLOAD / EDIT
  // ------------------------------------------------

  const handleSaveDocument = (form, file) => {
    const type = file
      ? file.name.split(".").pop().toUpperCase()
      : editingDocument?.type || "PDF";

    const updatedDocument = {
      ...form,
      type,
      size: file?.size ?? editingDocument?.size ?? 0,
      uploadedAt: editingDocument
        ? editingDocument.uploadedAt
        : new Date().toISOString().slice(0, 10),
      url: file
        ? URL.createObjectURL(file)
        : editingDocument?.url || null,
    };

    if (editingDocument) {
      setDocuments((prev) =>
        prev.map((doc) =>
          doc.id === editingDocument.id
            ? { ...doc, ...updatedDocument }
            : doc
        )
      );
    } else {
      setDocuments((prev) => [
        {
          ...updatedDocument,
          id: Date.now(),
        },
        ...prev,
      ]);
    }

    setModalOpen(false);
    setEditingDocument(null);
  };

  const handleEdit = (doc) => {
    setSelectedDocument(null);
    setEditingDocument(doc);
    setModalOpen(true);
    setOpenMenu(null);
  };

  // ------------------------------------------------
  // DELETE
  // ------------------------------------------------

  const handleDelete = (doc) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${doc.name}?`
    );

    if (!confirmed) return;

    if (doc.url) {
      URL.revokeObjectURL(doc.url);
    }

    setDocuments((prev) =>
      prev.filter((item) => item.id !== doc.id)
    );
  };

  // ------------------------------------------------
  // DOWNLOAD
  // ------------------------------------------------

  const handleDownload = (doc) => {
    if (!doc.url) {
      alert("This is sample data. Upload a real file to download it.");
      return;
    }

    const link = document.createElement("a");
    link.href = doc.url;
    link.download = doc.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  // ------------------------------------------------
  // RESET FILTERS
  // ------------------------------------------------

  const resetFilters = () => {
    setSearch("");
    setCategoryFilter("All Categories");
    setStatusFilter("All Status");
    setSortOrder("newest");
  };

  // ------------------------------------------------
  // UI
  // ------------------------------------------------

  return (
    <div className="min-h-full space-y-7 p-5 text-[var(--text-primary)] sm:p-6 lg:p-8">

      {/* PAGE HEADER */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-[var(--text-muted)]">
            <span>Admin</span>
            <span>/</span>
            <span className="text-[var(--accent)]">Documents</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Document Management
          </h1>

          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Organize, manage and review employee documents in one place.
          </p>
        </div>

        <button
          onClick={() => {
            setEditingDocument(null);
            setModalOpen(true);
          }}
          className="flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-[var(--accent-hover)]"
        >
          <Plus size={18} />
          Upload Document
        </button>
      </section>

      {/* STATISTICS */}
      <DocumentStats documents={documents} />

      {/* STORAGE / CATEGORY OVERVIEW */}
      <Card className="p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[var(--accent)]/10 p-3 text-[var(--accent)]">
              <FolderOpen size={23} />
            </div>

            <div>
              <h3 className="font-semibold">Document Repository</h3>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                Documents organized by category
              </p>
            </div>
          </div>

          <p className="text-sm font-semibold text-[var(--text-secondary)]">
            {documents.length} total files
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {categories.slice(1, 5).map((category) => {
            const count = documents.filter(
              (d) => d.category === category
            ).length;

            return (
              <button
                key={category}
                onClick={() => {
                  setCategoryFilter(category);
                  setCurrentPage(1);
                }}
                className={`rounded-xl border p-4 text-left transition ${
                  categoryFilter === category
                    ? "border-[var(--accent)] bg-[var(--hover-bg)]"
                    : "border-[var(--border-color)] hover:bg-[var(--bg-hover)]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <FileText
                    size={20}
                    className="text-[var(--accent)]"
                  />
                  <span className="text-lg font-bold">{count}</span>
                </div>

                <p className="mt-3 text-xs font-medium text-[var(--text-secondary)]">
                  {category}
                </p>
              </button>
            );
          })}
        </div>
      </Card>

      {/* DOCUMENT TABLE */}
      <Card className="overflow-hidden">

        {/* TABLE HEADER */}
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-color)] p-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="text-lg font-bold">All Documents</h2>

            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {filteredDocuments.length} document records found
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden text-xs text-[var(--text-muted)] sm:inline">
              Sort by:
            </span>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>

        {/* SEARCH AND FILTERS */}
        <div className="flex flex-col gap-3 border-b border-[var(--border-color)] p-5 sm:px-6 lg:flex-row lg:items-center">

          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search document or employee..."
              className="w-full rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[var(--accent)]"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:flex">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="min-w-0 rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="min-w-0 rounded-lg border border-[var(--border-color)] bg-[var(--bg-input)] px-3 py-2.5 text-sm outline-none focus:border-[var(--accent)]"
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            <button
              onClick={resetFilters}
              className="flex items-center justify-center gap-2 rounded-lg border border-[var(--border-color)] px-3 py-2.5 text-sm text-[var(--text-secondary)] transition hover:bg-[var(--bg-hover)]"
            >
              <RotateCcw size={15} />
              Reset
            </button>
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead>
              <tr className="bg-[var(--bg-hover)]/50 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                <th className="px-6 py-4">Document</th>
                <th className="px-4 py-4">Employee</th>
                <th className="px-4 py-4">Category</th>
                <th className="px-4 py-4">Upload Date</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[var(--border-color)]">
              {paginatedDocuments.length > 0 ? (
                paginatedDocuments.map((doc) => (
                  <DocumentRow
                    key={doc.id}
                    document={doc}
                    onView={setSelectedDocument}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onDownload={handleDownload}
                    openMenu={openMenu}
                    setOpenMenu={setOpenMenu}
                  />
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-16 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--hover-bg)] text-[var(--accent)]">
                      <Files size={27} />
                    </div>

                    <h3 className="mt-4 text-base font-semibold">
                      No documents found
                    </h3>

                    <p className="mt-1 text-sm text-[var(--text-muted)]">
                      Try changing your search or filter criteria.
                    </p>

                    <button
                      onClick={resetFilters}
                      className="mt-4 text-sm font-semibold text-[var(--accent)] hover:underline"
                    >
                      Clear filters
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="flex flex-col justify-between gap-4 border-t border-[var(--border-color)] p-5 sm:flex-row sm:items-center sm:px-6">
          <p className="text-xs text-[var(--text-muted)]">
            Showing{" "}
            {filteredDocuments.length === 0
              ? 0
              : (currentPage - 1) * pageSize + 1}{" "}
            to{" "}
            {Math.min(
              currentPage * pageSize,
              filteredDocuments.length
            )}{" "}
            of {filteredDocuments.length} documents
          </p>

          <div className="flex items-center justify-between gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="rounded-lg border border-[var(--border-color)] p-2 transition hover:bg-[var(--bg-hover)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            {Array.from(
              { length: totalPages },
              (_, i) => i + 1
            ).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`h-9 min-w-9 rounded-lg px-3 text-sm font-medium transition ${
                  currentPage === page
                    ? "bg-[var(--accent)] text-white"
                    : "border border-[var(--border-color)] hover:bg-[var(--bg-hover)]"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="rounded-lg border border-[var(--border-color)] p-2 transition hover:bg-[var(--bg-hover)] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </Card>

      {/* UPLOAD / EDIT MODAL */}
      <DocumentModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingDocument(null);
        }}
        onSave={handleSaveDocument}
        document={editingDocument}
      />

      {/* DOCUMENT DETAILS */}
      {selectedDocument && (
        <DocumentDetails
          document={selectedDocument}
          onClose={() => setSelectedDocument(null)}
          onEdit={handleEdit}
        />
      )}
    </div>
  );
}
