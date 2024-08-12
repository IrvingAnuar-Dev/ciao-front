import { Component, OnInit } from '@angular/core';
import { LocalStorageService } from '@services';
import { BtnColorDirective } from '../../_core/directives/btn-color.directive';
import { FilterPipe } from '../../_core/pipes/filter.pipe';
import { MatMenu, MatMenuTrigger } from '@angular/material/menu';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Utils } from '../../_core/utils/Utils';
import { AddEnrollmentsComponent } from './add-enrollments/add-enrollments.component';
import { DialogService } from '../../_shared/modal/dialog.service';
import { EnrollmentStudentsService } from '../../_core/services/enrollment-students.service';
import { VerifyEnrollmentComponent } from './verify-enrollment/verify-enrollment.component';

@Component({
  selector: 'app-application-enrollment',
  standalone: true,
  imports: [
    BtnColorDirective,
    FilterPipe,
    MatMenuTrigger,
    MatMenu
  ],
  templateUrl: './application-enrollment.component.html',
  styleUrl: './application-enrollment.component.scss'
})
export class ApplicationEnrollmentComponent implements OnInit {
  isAdmin: boolean = false;
  loadProcess: boolean = false;
  enrollments: any[] = [];
  searchText: string = '';
  selectItem: any;

  constructor(
          private localStorageService: LocalStorageService,
          private enrollmentStudentsService: EnrollmentStudentsService,
          private dialogService: DialogService,
          private dialog: MatDialog
  ) { }

  ngOnInit(): void {
    const userData = this.localStorageService.getUserData;
    this.isAdmin = userData.role.code === 'admin';
    if (this.isAdmin) {
      return this.viewAdmin();
    }
    this.viewStudent();
  }

  private viewAdmin(): void {
    this.loadProcess = true;
    this.enrollmentStudentsService.getAll().subscribe({
      next: (data) => {
        this.enrollments = data.data;
      },
      complete: () => { this.loadProcess = false;},
      error: () => { this.loadProcess = false;}
    });
  }

  private viewStudent(): void {
    this.loadProcess = true;
    this.enrollmentStudentsService.getByUser().subscribe({
      next: (data) => {
        if (data.status) {
          this.enrollments = data.data;
        }
      },
      complete: () => { this.loadProcess = false;},
      error: () => { this.loadProcess = false;}
    });
  }

  setItem(item): void {
    this.selectItem = item;
  }

  addEnrollment(): void {
    const config: MatDialogConfig<any> = {
      width: '50%',
      disableClose: true,
      data: {
        title: 'Realizar Soliciutd',
        dialogData: {
          action: 'enrollment',
          item: ''
        }
      }
    };

    const dialogRef = this.dialogService.open(AddEnrollmentsComponent, config);
    dialogRef.afterClosed().subscribe(result => {
      if (Utils.isObject(result)) {
        this.enrollments.push(result.data);
      }
    });
  }

  verifyEnrollments(student): void {
    this.selectItem = student;
    if (this.selectItem === undefined) return;

    const config: MatDialogConfig<any> = {
      width: '30%',
      disableClose: true,
      data: this.selectItem
    };

    const dialogRef = this.dialog.open(VerifyEnrollmentComponent, config);
    dialogRef.afterClosed().subscribe(result => {
      if (Utils.isObject(result)) {
        const { status, id } = result.data;
        const index = this.enrollments.findIndex(teacher => teacher.id === id);
        if (index !== -1) {
          this.selectItem.status = status;
          this.enrollments[index] = this.selectItem;
        }
      }
    });
  }
}
