import { FC } from "react";
import { Employee, Job } from "../types";

type PreviewCardProps = {
  employee?: Employee;
  job?: Job;
};

const PreviewCard: FC<PreviewCardProps> = ({ employee, job }) => {
  return (
    <section className="card">
      <div className="card-head spaced">
        <div className="inline-label">
          <span className="step-tag success">Preview</span>
          <h2>Assignment snapshot</h2>
        </div>
      </div>
      <div className="highlight preview-wrap">
        <div className="preview">
          <div className="preview-block">
            <p className="muted small">Employee</p>
            {employee ? (
              <>
                <p className="preview-title">{employee.name}</p>
                <p className="muted">
                  {employee.role} • {employee.availability ? "Available" : "Unavailable"}
                </p>
              </>
            ) : (
              <p className="muted">Pick an employee to see details.</p>
            )}
          </div>
          <div className="preview-block">
            <p className="muted small">Job</p>
            {job ? (
              <>
                <p className="preview-title">{job.name}</p>
                <p className="muted">
                  {job.startTime} – {job.endTime}
                </p>
              </>
            ) : (
              <p className="muted">Pick a job to see timing.</p>
            )}
          </div>
          <div className="preview-block">
            <p className="muted small">Next action</p>
            <p className="muted">
              {employee && job ? "Ready to assign. Hit the button above." : "Select both employee and job to proceed."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PreviewCard;

