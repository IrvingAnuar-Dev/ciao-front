import { Component, OnInit } from '@angular/core';
import { CardCopyComponent } from './card-copy/card-copy.component';
import { LocalStorageService } from '@services';
import { MatTooltip } from '@angular/material/tooltip';
import { BtnColorDirective } from '../../_core/directives/btn-color.directive';
import { MatProgressBar } from '@angular/material/progress-bar';
import { NgIf } from '@angular/common';
import { AdministratorComponent } from './administrator/administrator.component';
import { StudentsComponent } from './students/students.component';

@Component({
  selector: 'app-payments-students',
  standalone: true,
  imports: [
    CardCopyComponent,
    MatTooltip,
    BtnColorDirective,
    MatProgressBar,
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
