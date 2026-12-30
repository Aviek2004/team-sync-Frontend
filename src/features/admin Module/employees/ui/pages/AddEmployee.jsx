import { useNavigate } from "react-router";
import EmployeeForm from "../components/EmployeeForm";
import { useEmployeeMutations } from "../../hooks/useEmployees";
import { useToast } from "../../../../../shared/hooks/useToast";

const AddEmployee = () => {
  let navigate = useNavigate();
  let notify = useToast();
  let { addEmployee } = useEmployeeMutations();

  const handleSubmit = (data) => {
    addEmployee.mutate(data, {
      onSuccess: (employee) => {
        notify("success", `${employee.name} was added`);
        navigate("/home/employee");
      },
    });
  };

  return (
    <div className="min-h-full bg-[var(--bg-main)] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl space-y-7">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-[var(--text-muted)]">
            <span>Employees</span>
            <span>/</span>
            <span className="text-[var(--accent)]">Add Employee</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Add Employee
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Create an account and set what the new team member can access.
          </p>
        </div>

        <section className="rounded-2xl border border-[var(--border-color)] bg-[var(--bg-surface)]">
          <EmployeeForm
            mutation={addEmployee}
            submitLabel="Create Employee"
            pendingLabel="Creating..."
            onSubmit={handleSubmit}
            onCancel={() => navigate("/home/employee")}
          />
        </section>
      </div>
    </div>
  );
};

export default AddEmployee;
