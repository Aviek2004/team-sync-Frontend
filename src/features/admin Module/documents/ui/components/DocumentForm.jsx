import { useState } from "react";
import { useForm } from "react-hook-form";
import { Upload } from "lucide-react";
import {
  DOCUMENT_CATEGORIES,
  DOCUMENT_STATUSES,
  FILE_TYPES,
  formatSize,
  getFileProblem,
} from "../../constants/documentConstants";
import { useAssignableEmployees } from "../../../employees/hooks/useEmployees";
import FormField from "../../../employees/ui/components/FormField";
import { inputClass } from "../../../employees/constants/employeeConstants";
import ErrorState from "../../../../../shared/ui/ErrorState";
import { getErrorMessage } from "../../../../../shared/utils/errors";

// uploads a file, or edits the details of a document (admin only)
const DocumentForm = ({ document, isAdmin, mutation, onSubmit, onCancel }) => {
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState("");
  let needsEmployee = isAdmin && !document;
  let employees = useAssignableEmployees(needsEmployee);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, dirtyFields },
  } = useForm({
    defaultValues: {
      name: document?.name || "",
      employee: "",
      category: document?.category || "",
      status: document?.status || "Pending",
      description: document?.description || "",
    },
  });

  const chooseFile = (selected) => {
    if (!selected) return;
    let problem = getFileProblem(selected);
    setFileError(problem);
    setFile(problem ? null : selected);
    if (!problem && !dirtyFields.name) {
      setValue("name", selected.name.slice(0, 150), { shouldValidate: true });
    }
  };

  const submit = ({ employee, status, ...values }) => {
    if (mutation.isPending) return;
    onSubmit({
      ...values,
      name: values.name.trim(),
      description: values.description.trim(),
      ...(isAdmin && { status }),
      ...(needsEmployee && { employee }),
      ...(!document && { file }),
    });
  };

  const handleFormSubmit = (e) => {
    // the file is not part of react-hook-form, so both are checked here
    let problem = document ? "" : getFileProblem(file);
    if (problem && !fileError) setFileError(problem);
    handleSubmit((values) => !problem && submit(values))(e);
  };

  return (
    <form noValidate onSubmit={handleFormSubmit} className="space-y-5 p-5 sm:p-6">
      {!document && (
        <div>
          <label
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              chooseFile(e.dataTransfer.files?.[0]);
            }}
            className="block cursor-pointer rounded-xl border-2 border-dashed border-[var(--border-color)] bg-[var(--bg-input)] p-7 text-center transition focus-within:border-[var(--accent)] hover:border-[var(--accent)]"
          >
            <input
              type="file"
              aria-label="File"
              accept={FILE_TYPES.join(",")}
              onChange={(e) => {
                chooseFile(e.target.files?.[0]);
                // choosing the same file again must count as a change
                e.target.value = "";
              }}
              className="sr-only"
            />
            <Upload size={26} className="mx-auto text-[var(--accent)]" />
            <span className="mt-3 block break-words text-sm font-semibold">
              {file ? file.name : "Choose a file or drop it here"}
            </span>
            <span className="mt-1 block text-xs text-[var(--text-muted)]">
              {file ? formatSize(file.size) : "PDF, Word, Excel, PNG or JPG, up to 10 MB"}
            </span>
          </label>
          {fileError && (
            <p role="alert" className="mt-2 text-sm text-[var(--danger)]">
              {fileError}
            </p>
          )}
        </div>
      )}

      {employees.isError && (
        <ErrorState error={employees.error} onRetry={employees.refetch} />
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormField id="document-name" label="Document Name" required error={errors.name}>
          <input
            id="document-name"
            maxLength={150}
            {...register("name", {
              validate: (value) => value.trim().length > 0 || "Document name is required",
            })}
            className={inputClass}
          />
        </FormField>

        <FormField id="document-category" label="Category" required error={errors.category}>
          <select
            id="document-category"
            {...register("category", { required: "Choose a category" })}
            className={inputClass}
          >
            <option value="">Select category</option>
            {DOCUMENT_CATEGORIES.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </FormField>

        {needsEmployee && (
          <FormField id="document-employee" label="Employee" required error={errors.employee}>
            <select
              id="document-employee"
              disabled={employees.isPending}
              {...register("employee", { required: "Choose an employee" })}
              className={inputClass}
            >
              <option value="">
                {employees.isPending ? "Loading employees..." : "Select employee"}
              </option>
              {employees.data?.employees.map((employee) => (
                <option key={employee._id} value={employee._id}>
                  {employee.name} ({employee.email})
                </option>
              ))}
            </select>
          </FormField>
        )}

        {isAdmin && (
          <FormField id="document-status" label="Approval Status">
            <select id="document-status" {...register("status")} className={inputClass}>
              {DOCUMENT_STATUSES.map((status) => (
                <option key={status}>{status}</option>
              ))}
            </select>
          </FormField>
        )}

        <div className="sm:col-span-2">
          <FormField id="document-description" label="Description">
            <textarea
              id="document-description"
              rows={2}
              maxLength={500}
              {...register("description")}
              className={inputClass}
            />
          </FormField>
        </div>
      </div>

      {mutation.isError && (
        <p role="alert" className="text-sm text-[var(--danger)]">
          {getErrorMessage(mutation.error)}
        </p>
      )}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-[var(--border-color)] px-5 py-3 text-sm font-medium transition hover:bg-[var(--bg-hover)]"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={mutation.isPending}
          className="rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-hover)] disabled:cursor-wait disabled:opacity-60"
        >
          {document
            ? mutation.isPending ? "Saving..." : "Save Changes"
            : mutation.isPending ? "Uploading..." : "Upload Document"}
        </button>
      </div>
    </form>
  );
};

export default DocumentForm;
