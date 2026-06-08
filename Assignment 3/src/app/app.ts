import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Employee {
  id: number;
  name: string;
  department: string;
}

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  employees: Employee[] = [
    { id: 1, name: 'John Doe', department: 'Engineering' },
    { id: 2, name: 'Jane Smith', department: 'Marketing' },
    { id: 3, name: 'Alice Johnson', department: 'HR' },
    { id: 4, name: 'Bob Brown', department: 'Sales' }
  ];

  clearEmployees() {
    this.employees = [];
  }

  loadEmployees() {
    this.employees = [
      { id: 1, name: 'John Doe', department: 'Engineering' },
      { id: 2, name: 'Jane Smith', department: 'Marketing' },
      { id: 3, name: 'Alice Johnson', department: 'HR' },
      { id: 4, name: 'Bob Brown', department: 'Sales' }
    ];
  }
}
