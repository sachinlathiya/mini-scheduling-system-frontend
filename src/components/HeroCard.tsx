import { FC } from "react";

type HeroCardProps = {
  employeesCount: number;
  availableCount: number;
  jobsCount: number;
  scheduleCount: number;
};

const HeroCard: FC<HeroCardProps> = ({ employeesCount, availableCount, jobsCount, scheduleCount }) => {
  return (
    <section className="card hero">
      <div>
        <p className="eyebrow">Scheduling dashboard</p>
        <h1>Mini Scheduling</h1>
        <p className="muted">
          A pragmatic roster UI — filter your crew, pick the job, and keep everyone in sync.
        </p>
      </div>
      <div className="metrics">
        <div className="metric">
          <p className="metric-label">Employees</p>
          <p className="metric-value">{employeesCount}</p>
          <p className="metric-sub">Total</p>
        </div>
        <div className="metric">
          <p className="metric-label">Available</p>
          <p className="metric-value success">{availableCount}</p>
          <p className="metric-sub">Ready to assign</p>
        </div>
        <div className="metric">
          <p className="metric-label">Jobs</p>
          <p className="metric-value">{jobsCount}</p>
          <p className="metric-sub">Open slots</p>
        </div>
        <div className="metric">
          <p className="metric-label">Scheduled</p>
          <p className="metric-value">{scheduleCount}</p>
          <p className="metric-sub">Current assignments</p>
        </div>
      </div>
    </section>
  );
};

export default HeroCard;

