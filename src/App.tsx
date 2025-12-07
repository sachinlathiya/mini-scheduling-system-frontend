import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Assignment, Employee, Job } from "./types";
import HeroCard from "./components/HeroCard";
import EmployeePicker from "./components/EmployeePicker";
import JobPicker from "./components/JobPicker";
import PreviewCard from "./components/PreviewCard";
import ScheduleCard from "./components/ScheduleCard";
import DeleteModal from "./components/DeleteModal";

type ApiError = { error: string };

const roleOptions = ["All", "TCP", "LCT", "Supervisor"];

// Use a single axios instance so the API base can be configured via env var.
// Defaults to /api for local dev, which is proxied by Vite.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE ?? "/api",
});

function App() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [schedule, setSchedule] = useState<Assignment[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [selectedJob, setSelectedJob] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [scheduleNameTerm, setScheduleNameTerm] = useState("");
  const [scheduleRole, setScheduleRole] = useState("All");
  const [scheduleJob, setScheduleJob] = useState("All");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<{ id: string; label: string } | null>(null);

  const availableCount = useMemo(
    () => employees.filter((e) => e.availability).length,
    [employees]
  );

  const chosenEmployee = useMemo(
    () => employees.find((e) => e.id === selectedEmployee),
    [employees, selectedEmployee]
  );

  const chosenJob = useMemo(() => jobs.find((j) => j.id === selectedJob), [jobs, selectedJob]);

  useEffect(() => {
    const load = async () => {
      const [emp, jb, sch] = await Promise.all([
        api.get<Employee[]>("/employees"),
        api.get<Job[]>("/jobs"),
        api.get<Assignment[]>("/schedule"),
      ]);
      setEmployees(emp.data);
      setJobs(jb.data);
      setSchedule(sch.data);
    };
    load().catch((err) => setError(err.message));
  }, []);

  const filteredEmployees = useMemo(() => {
    return employees.filter((e) => {
      if (roleFilter !== "All" && e.role !== roleFilter) return false;
      if (availableOnly && !e.availability) return false;
      if (searchTerm && !e.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
      return true;
    });
  }, [employees, roleFilter, availableOnly, searchTerm]);

  const jobLabel = (job: Job) => `${job.name} - ${job.startTime} to ${job.endTime}`;

  const handleAssign = async () => {
    setError("");
    if (!selectedEmployee || !selectedJob) {
      setError("Please pick an employee and a job first.");
      return;
    }
    setBusy(true);
    try {
      const resp = await api.post<Assignment | ApiError>("/assign", {
        employeeId: selectedEmployee,
        jobId: selectedJob,
      });
      if ("error" in resp.data) {
        setError(resp.data.error);
        return;
      }
      setSchedule((prev) => [...prev, resp.data as Assignment]);
    } catch (err: any) {
      setError(err.response?.data?.error || err.message || "Failed to assign");
    } finally {
      setBusy(false);
    }
  };

  const startDelete = (id: string) => {
    const assignment = schedule.find((s) => s.id === id);
    const emp = assignment ? lookupEmployee(assignment.employeeId) : undefined;
    const job = assignment ? lookupJob(assignment.jobId) : undefined;
    const label =
      emp || job
        ? `${emp?.name ?? "employee"}${job ? ` → ${job.name}` : ""}`
        : "this assignment";
    setPendingDelete({ id, label });
  };

  const handleDelete = async () => {
    if (!pendingDelete) return;
    setError("");
    try {
      await api.delete(`/assign/${pendingDelete.id}`);
      setSchedule((prev) => prev.filter((s) => s.id !== pendingDelete.id));
      setPendingDelete(null);
    } catch (err: any) {
      setError(err.response?.data?.error || "Could not delete assignment");
    }
  };

  const lookupEmployee = (id: string) => employees.find((e) => e.id === id);
  const lookupJob = (id: string) => jobs.find((j) => j.id === id);
  const maxEmployeeResults = 100;
  const visibleEmployees = filteredEmployees.slice(0, maxEmployeeResults);

  const filteredSchedule = useMemo(() => {
    return schedule.filter((s) => {
      const emp = lookupEmployee(s.employeeId);
      const job = lookupJob(s.jobId);
      if (scheduleNameTerm && !emp?.name.toLowerCase().includes(scheduleNameTerm.toLowerCase())) return false;
      if (scheduleRole !== "All" && emp?.role !== scheduleRole) return false;
      if (scheduleJob !== "All" && job?.id !== scheduleJob) return false;
      return true;
    });
  }, [schedule, scheduleNameTerm, scheduleRole, scheduleJob, employees, jobs]);

  return (
    <>
      <div className="page">
        <HeroCard
          employeesCount={employees.length}
          availableCount={availableCount}
          jobsCount={jobs.length}
          scheduleCount={schedule.length}
        />

        <div className="grid two-col">
          <EmployeePicker
            roleOptions={roleOptions}
            roleFilter={roleFilter}
            setRoleFilter={setRoleFilter}
            availableOnly={availableOnly}
            setAvailableOnly={setAvailableOnly}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filteredEmployees={filteredEmployees}
            visibleEmployees={visibleEmployees}
            selectedEmployee={selectedEmployee}
            setSelectedEmployee={setSelectedEmployee}
            maxEmployeeResults={maxEmployeeResults}
          />

          <JobPicker
            jobs={jobs}
            selectedJob={selectedJob}
            setSelectedJob={setSelectedJob}
            busy={busy}
            error={error}
            onAssign={handleAssign}
            jobLabel={jobLabel}
          />
        </div>

        <div className="utility-bar">
          <button
            type="button"
            className={`icon-toggle ${showPreview ? "active" : ""}`}
            onClick={() => setShowPreview((prev) => !prev)}
          >
            <span className="icon-gear" aria-hidden="true">
              <svg viewBox="0 0 24 24" role="presentation" focusable="false">
                <path
                  d="M12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7Zm8.4-3.5c0-.3-.02-.61-.07-.91l1.83-1.43-1.47-2.55-2.16.58a6.9 6.9 0 0 0-1.35-.79l-.32-2.22h-2.94l-.32 2.22c-.47.19-.92.46-1.35.79l-2.16-.58-1.47 2.55 1.83 1.43c-.05.3-.07.6-.07.91 0 .31.02.61.07.91l-1.83 1.43 1.47 2.55 2.16-.58c.43.33.88.6 1.35.79l.32 2.22h2.94l.32-2.22c.47-.19.92-.46 1.35-.79l2.16.58 1.47-2.55-1.83-1.43c.05-.3.07-.6.07-.91Z"
                  fill="currentColor"
                />
              </svg>
            </span>
            <span className="icon-toggle-label">{showPreview ? "Hide preview card" : "Show preview card"}</span>
            <span className={`pill micro ${showPreview ? "available" : "unavailable"}`}>
              {showPreview ? "On" : "Off"}
            </span>
          </button>
        </div>

        {showPreview && <PreviewCard employee={chosenEmployee} job={chosenJob} />}

        <ScheduleCard
          schedule={schedule}
          filteredSchedule={filteredSchedule}
          scheduleNameTerm={scheduleNameTerm}
          setScheduleNameTerm={setScheduleNameTerm}
          scheduleRole={scheduleRole}
          setScheduleRole={setScheduleRole}
          scheduleJob={scheduleJob}
          setScheduleJob={setScheduleJob}
          roleOptions={roleOptions}
          jobs={jobs}
          lookupEmployee={lookupEmployee}
          lookupJob={lookupJob}
          onDelete={startDelete}
        />
      </div>

      <DeleteModal pendingDelete={pendingDelete} onCancel={() => setPendingDelete(null)} onConfirm={handleDelete} />
    </>
  );
}

export default App;


