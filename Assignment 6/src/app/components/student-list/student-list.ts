import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Observable } from 'rxjs';
import { Student, StudentService } from '../../services/student.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-list',
  imports: [CommonModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentListComponent implements OnInit {
  students$!: Observable<Student[]>;
  
  @Output() editStudent = new EventEmitter<Student>();

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.students$ = this.studentService.getStudents();
  }

  onEdit(student: Student) {
    this.editStudent.emit(student);
  }

  onDelete(id: string) {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(id);
    }
  }
}
