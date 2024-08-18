import { Component, OnInit } from '@angular/core';
import { LocalStorageService } from '@services';
import { NgIf } from '@angular/common';
import { AdministratorComponent } from './administrator/administrator.component';
import { StudentsComponent } from './students/students.component';

@Component({
  selector: 'app-payments-students',
  standalone: true,
  imports: [
    NgIf,
    AdministratorComponent,
    StudentsComponent
  ],
  templateUrl: './payments-students.component.html',
  styleUrl: './payments-students.component.scss'
})
export class PaymentsStudentsComponent implements OnInit {
  isAdmin: boolean = false;
  isStudent: boolean = false;

  constructor(
          private localStorageService: LocalStorageService
  ) {}

  ngOnInit(): void {
    this.isAdmin = this.localStorageService.isAdmin;
    this.isStudent = this.localStorageService.isStudent;

  }

}
