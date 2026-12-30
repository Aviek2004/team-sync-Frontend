// must match the enums in the backend document model
export const DOCUMENT_CATEGORIES = [
  "Employment",
  "Identity",
  "Payroll",
  "Personal",
  "Financial",
  "Legal",
  "Other",
];

export const DOCUMENT_STATUSES = ["Pending", "Approved", "Rejected"];

export const DOCUMENT_LIST_LIMIT = 10;

export const FILE_TYPES = [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".png", ".jpg", ".jpeg"];

const MAX_FILE_SIZE = 10 * 1024 * 1024;

export const getFileProblem = (file) => {
  if (!file) return "Choose a file.";
  if (!FILE_TYPES.some((type) => file.name.toLowerCase().endsWith(type))) {
    return "Choose a PDF, Word, Excel, PNG or JPG file.";
  }
  if (file.size > MAX_FILE_SIZE) return "Choose a file of 10 MB or less.";
  return "";
};

export const formatSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};
