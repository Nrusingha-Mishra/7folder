import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardCardsComponent } from './components/dashboard-cards/dashboard-cards';
import { SearchBarComponent } from './components/search-bar/search-bar';
import { EmployeeTableComponent } from './components/employee-table/employee-table';
import { Employee, MOCK_EMPLOYEES } from './models/employee';

@Component({
  selector: 'app-root',
  imports: [CommonModule, DashboardCardsComponent, SearchBarComponent, EmployeeTableComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  title = 'Employee Dashboard';
  allEmployees: Employee[] = [];
  filteredEmployees: Employee[] = [];

  ngOnInit() {
    // Initialize with mock data
    this.allEmployees = [...MOCK_EMPLOYEES];
    this.filteredEmployees = [...this.allEmployees];
  }

  onSearch(searchTerm: string) {
    if (!searchTerm) {
      this.filteredEmployees = [...this.allEmployees];
      return;
    }

    const term = searchTerm.toLowerCase().trim();
    this.filteredEmployees = this.allEmployees.filter(emp => 
      emp.name.toLowerCase().includes(term)
    );
  }
}
