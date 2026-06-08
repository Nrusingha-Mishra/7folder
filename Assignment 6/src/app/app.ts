import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentFormComponent } from './components/student-form/student-form';
import { StudentListComponent } from './components/student-list/student-list';
import { Student } from './services/student.service';

@Component({
  selector: 'app-root',
  imports: [CommonModule, StudentFormComponent, StudentListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Student Management System';
  showForm = false;
  selectedStudent: Student | null = null;

  openForm() {
    this.selectedStudent = null;
    this.showForm = true;
  }

  handleEdit(student: Student) {
    this.selectedStudent = student;
    this.showForm = true;
  }

  closeForm() {
    this.showForm = false;
    this.selectedStudent = null;
  }
}
