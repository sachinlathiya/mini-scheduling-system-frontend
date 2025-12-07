import { Dispatch, FC, SetStateAction } from "react";
import { Job } from "../types";

type JobPickerProps = {
  jobs: Job[];
  selectedJob: string;
  setSelectedJob: Dispatch<SetStateAction<string>>;
  busy: boolean;
  error: string;
  onAssign: () => void;
  jobLabel: (job: Job) => string;
};

const JobPicker: FC<JobPickerProps> = ({ jobs, selectedJob, setSelectedJob, busy, error, onAssign, jobLabel }) => {
  return (
    <section className="card">
      <div className="card-head">
        <span className="step-tag accent">Step 2</span>
        <h2>Pick a job</h2>
      </div>
      <p className="muted small">Jobs are ordered as provided by the API.</p>
      <div className="inline-actions">
        <select className="control" value={selectedJob} onChange={(e) => setSelectedJob(e.target.value)}>
          <option value="">-- choose job --</option>
          {jobs.map((j) => (
            <option key={j.id} value={j.id}>
              {jobLabel(j)}
            </option>
          ))}
        </select>
        <button className="primary" onClick={onAssign} disabled={busy}>
          {busy ? "Working..." : "Assign employee"}
        </button>
      </div>
      {error && <p className="error">Oops: {error}</p>}
    </section>
  );
};

export default JobPicker;

