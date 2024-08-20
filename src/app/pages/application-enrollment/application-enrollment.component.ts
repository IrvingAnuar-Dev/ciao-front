import { Component, OnInit, ViewChild } from '@angular/core';
import { LocalStorageService, EnrollmentStudentsService } from '@services';
import { BtnColorDirective } from '../../_core/directives/btn-color.directive';
import { FilterPipe } from '../../_core/pipes/filter.pipe';
import { MatMenu, MatMenuTrigger } from '@angular/material/menu';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Utils } from '../../_core/utils/Utils';
import { AddEnrollmentsComponent } from './add-enrollments/add-enrollments.component';
import { DialogService } from '../../_shared/modal/dialog.service';
import { VerifyEnrollmentComponent } from './verify-enrollment/verify-enrollment.component';
import { AlertBannerComponent } from '../../_shared/alert-banner/alert-banner.component';

@Component({
  selector: 'app-application-enrollment',
  standalone: true,
  imports: [
    BtnColorDirective,
    FilterPipe,
    MatMenuTrigger,
    MatMenu,
    AlertBannerComponent
  ],
  templateUrl: './application-enrollment.component.html',
  styleUrl: './application-enrollment.component.scss'
})
export class ApplicationEnrollmentComponent implements OnInit {
  @ViewChild('alertBanner') alertBanner: AlertBannerComponent;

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
    this.isAdmin = this.localStorageService.isAdmin;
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
        if (result.status) {
          this.enrollments.push(result.data);
          return this.alertBanner.setMessage(result.message, 'success');
        }

        this.alertBanner.setMessage(result.message, 'error');
      }
    });
  }

  verifyEnrollments(student): void {
    if (student.status !== 'pending'){
      return;
    }

    this.selectItem = student;
    if (this.selectItem === undefined) return;

    const config: MatDialogConfig<any> = {
      width: '30%',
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
