import { Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Student {
  id: string;
  name: string;
  email: string;
  course: string;
}

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private students: Student[] = [];
  private studentsSubject = new BehaviorSubject<Student[]>([]);

  // We can also use Angular Signals for state management
  public studentsSignal = signal<Student[]>([]);

  constructor() {
    // Load initial data if any or start empty
    this.students = [
      { id: this.generateId(), name: 'Alice Smith', email: 'alice@example.com', course: 'Computer Science' },
      { id: this.generateId(), name: 'Bob Johnson', email: 'bob@example.com', course: 'Information Technology' }
    ];
    this.updateState();
  }

  getStudents(): Observable<Student[]> {
    return this.studentsSubject.asObservable();
  }

  addStudent(studentData: Omit<Student, 'id'>) {
    const newStudent: Student = {
      ...studentData,
      id: this.generateId()
    };
    this.students = [...this.students, newStudent];
    this.updateState();
  }

  updateStudent(updatedStudent: Student) {
    this.students = this.students.map(s => 
      s.id === updatedStudent.id ? updatedStudent : s
    );
    this.updateState();
  }

  deleteStudent(id: string) {
    this.students = this.students.filter(s => s.id !== id);
    this.updateState();
  }

  private updateState() {
    this.studentsSubject.next([...this.students]);
    this.studentsSignal.set([...this.students]);
  }

  private generateId(): string {
    return Math.random().toString(36).substring(2, 9);
  }
}
