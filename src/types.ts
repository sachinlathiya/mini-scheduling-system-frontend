export type Employee = {
  id: string;
  name: string;
  role: string;
  availability: boolean;
};

export type Job = {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
};

export type Assignment = {
  id: string;
  employeeId: string;
  jobId: string;
  startTime: string;
  endTime: string;
};


