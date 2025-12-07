import { Dispatch, FC, SetStateAction } from "react";
import { Employee } from "../types";

type EmployeePickerProps = {
  roleOptions: string[];
  roleFilter: string;
  setRoleFilter: Dispatch<SetStateAction<string>>;
  availableOnly: boolean;
  setAvailableOnly: Dispatch<SetStateAction<boolean>>;
  searchTerm: string;
  setSearchTerm: Dispatch<SetStateAction<string>>;
  filteredEmployees: Employee[];
  visibleEmployees: Employee[];
  selectedEmployee: string;
  setSelectedEmployee: Dispatch<SetStateAction<string>>;
  maxEmployeeResults: number;
};

const EmployeePicker: FC<EmployeePickerProps> = ({
  roleOptions,
  roleFilter,
  setRoleFilter,
  availableOnly,
  setAvailableOnly,
  searchTerm,
  setSearchTerm,
  filteredEmployees,
  visibleEmployees,
  selectedEmployee,
  setSelectedEmployee,
  maxEmployeeResults,
}) => {
  return (
    <section className="card">
      <div className="card-head">
        <span className="step-tag">Step 1</span>
        <h2>Pick an employee</h2>
      </div>
      <div className="filters">
        <div className="filters-row">
          <label className="inline-label">
            <span>Role</span>
            <select className="control" value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
              {roleOptions.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
          <label className="toggle">
            <input type="checkbox" checked={availableOnly} onChange={(e) => setAvailableOnly(e.target.checked)} />
            <span>Only show available</span>
          </label>
        </div>
      </div>
      <div className="search-select">
        <input
          className="control"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search and select an employee"
        />
        <div className="options">
          {filteredEmployees.length === 0 && <p className="muted small">No matches.</p>}
          {visibleEmployees.map((e) => (
            <button
              type="button"
              key={e.id}
              className={`option ${selectedEmployee === e.id ? "active" : ""}`}
              onClick={() => {
                setSelectedEmployee(e.id);
                setSearchTerm(e.name);
              }}
            >
              <div className="option-top">
                <span className="option-title" title={e.name}>
                  {e.name}
                </span>
                <span className={`pill ${e.availability ? "available" : "unavailable"}`}>
                  {e.availability ? "Available" : "Unavailable"}
                </span>
              </div>
              <span className="muted">{e.role}</span>
            </button>
          ))}
          {filteredEmployees.length > maxEmployeeResults && (
            <p className="muted small">
              Showing first {maxEmployeeResults} of {filteredEmployees.length} matches. Narrow your search to see more.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default EmployeePicker;

