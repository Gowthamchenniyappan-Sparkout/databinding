import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { title } from 'node:process';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
    showPassedOnly = false;

  students = [
    { name: 'Gowtham', marks: 85 },
    { name: 'Arun', marks: 40 },
    { name: 'Kumar', marks: 70 },
    { name: 'Ravi', marks: 55 }
  ];

  getFilteredStudents() {
    return this.showPassedOnly
      ? this.students.filter(s => s.marks >= 50)
      : this.students;
  }

  getGrade(marks: number): string {
    if (marks >= 80) return 'A';
    else if (marks >= 60) return 'B';
    else if (marks >= 50) return 'C';
    else return 'F';
  }

  title = 'Top 5 Movies'
  movie:Movies[] = [
    {title:'thuppakki', director:'murugados', }
  ]

class Movies {
    title!:string;
    director!:string;
  }

}

