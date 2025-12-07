import { Dispatch, FC, SetStateAction } from "react";
import { Assignment, Employee, Job } from "../types";

type ScheduleCardProps = {
  schedule: Assignment[];
  filteredSchedule: Assignment[];
  scheduleNameTerm: string;
  setScheduleNameTerm: Dispatch<SetStateAction<string>>;
  scheduleRole: string;
  setScheduleRole: Dispatch<SetStateAction<string>>;
  scheduleJob: string;
  setScheduleJob: Dispatch<SetStateAction<string>>;
  roleOptions: string[];
  jobs: Job[];
  lookupEmployee: (id: string) => Employee | undefined;
  lookupJob: (id: string) => Job | undefined;
  onDelete: (id: string) => void;
};

const ScheduleCard: FC<ScheduleCardProps> = ({
  schedule,
  filteredSchedule,
  scheduleNameTerm,
  setScheduleNameTerm,
  scheduleRole,
  setScheduleRole,
  scheduleJob,
  setScheduleJob,
  roleOptions,
  jobs,
  lookupEmployee,
  lookupJob,
  onDelete,
}) => {
  const summary =
    scheduleRole === "All" && scheduleJob === "All" && !scheduleNameTerm
      ? ""
      : `Filtered by: ${scheduleRole === "All" ? "all roles" : scheduleRole} / ${
          scheduleJob === "All" ? "all jobs" : lookupJob(scheduleJob)?.name || "selected job"
        }${scheduleNameTerm ? ` / names matching "${scheduleNameTerm.trim() || "..."}"` : ""}`;

  return (
    <section className="card">
      <div className="card-head spaced">
        <h2>Schedule</h2>
        <div className="filters-row compact single-line">
          <input
            className="control compact-input"
            placeholder="Search by name"
            value={scheduleNameTerm}
            onChange={(e) => setScheduleNameTerm(e.target.value)}
          />
          <select className="control compact-input" value={scheduleRole} onChange={(e) => setScheduleRole(e.target.value)}>
            {roleOptions.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          <select className="control compact-input" value={scheduleJob} onChange={(e) => setScheduleJob(e.target.value)}>
            <option value="All">All jobs</option>
            {jobs.map((j) => (
              <option key={j.id} value={j.id}>
                {j.name}
              </option>
            ))}
          </select>
        </div>
        {summary && <p className="muted small schedule-summary">{summary}</p>}
      </div>
      {schedule.length === 0 ? (
        <div className="empty-state">
          <div className="bubble">🗂️</div>
          <div>
            <p className="preview-title">Nothing booked yet</p>
            <p className="muted">Assign your first shift to see it appear here.</p>
          </div>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Employee</th>
                <th>Role</th>
                <th>Job</th>
                <th>Time</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {filteredSchedule.map((s) => {
                const emp = lookupEmployee(s.employeeId);
                const job = lookupJob(s.jobId);
                const available = emp?.availability ?? false;
                return (
                  <tr key={s.id}>
                    <td>
                      <div className="row-main">
                        <span className="title">{emp?.name || s.employeeId}</span>
                        <span className={`pill ${available ? "available" : "unavailable"}`}>
                          {available ? "Available" : "Unavailable"}
                        </span>
                      </div>
                    </td>
                    <td>{emp?.role || "?"}</td>
                    <td>{job?.name || s.jobId}</td>
                    <td>
                      {s.startTime} - {s.endTime}
                    </td>
                    <td>
                      <button className="ghost" onClick={() => onDelete(s.id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default ScheduleCard;

