import { Component } from '@angular/core';
import { Header } from './header/header';
import { Student } from './student/student';
import { Footer } from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [Header, Student, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  studentDetails = {
    name: 'John Doe',
    email: 'john@gmail.com',
    course: 'Angular',
    mobile: '1234567890'
  };
}
