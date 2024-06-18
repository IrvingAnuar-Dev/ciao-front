import { Component } from '@angular/core';
import { studentsMockup } from '../students/students.mockup';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-teachers',
  standalone: true,
  imports: [
    NgClass
  ],
  templateUrl: './teachers.component.html',
  styleUrl: './teachers.component.scss'
})
export class TeachersComponent {
  students: any[] = studentsMockup;
  viewTable: boolean = true;

  ngOnInit(): void {
  }

  changeView(type: string): void {
    this.viewTable = type === 'table';
  }
}
