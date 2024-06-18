import { Component, OnInit } from '@angular/core';
import { studentsMockup } from './students.mockup';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [],
  templateUrl: './students.component.html',
  styleUrl: './students.component.scss'
})
export class StudentsComponent implements OnInit {
  students: any[] = studentsMockup;

  ngOnInit(): void {
  }

}
