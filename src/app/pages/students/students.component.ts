import { Component, OnInit } from '@angular/core';
import { studentsMockup } from './students.mockup';
import { MatTooltip } from '@angular/material/tooltip';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [
    MatTooltip,
    NgClass
  ],
  templateUrl: './students.component.html',
  styleUrl: './students.component.scss'
})
export class StudentsComponent implements OnInit {
  students: any[] = studentsMockup;
  viewTable: boolean = true;

  ngOnInit(): void {
  }

  changeView(type: string): void {
    this.viewTable = type === 'table';
  }

}
