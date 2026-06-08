import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Student, StudentService } from '../../services/student.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-form',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentFormComponent implements OnChanges {
  @Input() studentToEdit: Student | null = null;
  @Output() formClosed = new EventEmitter<void>();

  studentForm: FormGroup;
  isEditMode = false;

  constructor(private fb: FormBuilder, private studentService: StudentService) {
    this.studentForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      course: ['', [Validators.required]]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['studentToEdit'] && this.studentToEdit) {
      this.isEditMode = true;
      this.studentForm.patchValue({
        name: this.studentToEdit.name,
        email: this.studentToEdit.email,
        course: this.studentToEdit.course
      });
    } else {
      this.isEditMode = false;
      this.studentForm.reset();
    }
  }

  onSubmit() {
    if (this.studentForm.valid) {
      if (this.isEditMode && this.studentToEdit) {
        this.studentService.updateStudent({
          ...this.studentToEdit,
          ...this.studentForm.value
        });
      } else {
        this.studentService.addStudent(this.studentForm.value);
      }
      this.resetForm();
    } else {
      this.studentForm.markAllAsTouched();
    }
  }

  resetForm() {
    this.studentForm.reset();
    this.isEditMode = false;
    this.studentToEdit = null;
    this.formClosed.emit();
  }
}
