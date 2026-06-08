export interface Employee {
  id: string;
  name: string;
  department: string;
  salary: number;
  isActive: boolean;
}

export const MOCK_EMPLOYEES: Employee[] = [
  { id: 'E1001', name: 'Alice Smith', department: 'Engineering', salary: 120000, isActive: true },
  { id: 'E1002', name: 'Bob Johnson', department: 'Marketing', salary: 85000, isActive: true },
  { id: 'E1003', name: 'Charlie Brown', department: 'Sales', salary: 90000, isActive: false },
  { id: 'E1004', name: 'Diana Prince', department: 'HR', salary: 95000, isActive: true },
  { id: 'E1005', name: 'Evan Davis', department: 'Engineering', salary: 110000, isActive: true },
  { id: 'E1006', name: 'Fiona Gallagher', department: 'Marketing', salary: 88000, isActive: true },
  { id: 'E1007', name: 'George Miller', department: 'Sales', salary: 92000, isActive: false },
  { id: 'E1008', name: 'Hannah Abbott', department: 'Finance', salary: 105000, isActive: true },
];
