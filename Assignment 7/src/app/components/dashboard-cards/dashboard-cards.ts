import { Component, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Employee } from '../../models/employee';

@Component({
  selector: 'app-dashboard-cards',
  imports: [CommonModule],
  templateUrl: './dashboard-cards.html',
  styleUrl: './dashboard-cards.css'
})
export class DashboardCardsComponent implements OnChanges {
  @Input() employees: Employee[] = [];

  totalEmployees = 0;
  activeEmployees = 0;
  departmentCount = 0;

  ngOnChanges() {
    this.calculateStats();
  }

  private calculateStats() {
    this.totalEmployees = this.employees.length;
    this.activeEmployees = this.employees.filter(e => e.isActive).length;
    
    // Calculate unique departments
    const departments = new Set(this.employees.map(e => e.department));
    this.departmentCount = departments.size;
  }
}
