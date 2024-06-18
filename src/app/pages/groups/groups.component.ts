import { Component } from '@angular/core';
import { studentsMockup } from '../students/students.mockup';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-groups',
  standalone: true,
  imports: [
    NgClass
  ],
  templateUrl: './groups.component.html',
  styleUrl: './groups.component.scss'
})
export class GroupsComponent {
  students: any[] = studentsMockup;
  viewTable: boolean = true;

  ngOnInit(): void {
  }

  changeView(type: string): void {
    this.viewTable = type === 'table';
  }
}
