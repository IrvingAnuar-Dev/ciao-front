import { Component, Inject, OnInit } from '@angular/core';
import { BtnColorDirective } from '../../../_core/directives/btn-color.directive';
import { MAT_DIALOG_DATA, MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { EnrollmentStudentsService } from '../../../_core/services/enrollment-students.service';

@Component({
  selector: 'app-verify-enrollment',
  standalone: true,
  imports: [
    BtnColorDirective,
    MatDialogClose
  ],
  templateUrl: './verify-enrollment.component.html',
  styleUrl: './verify-enrollment.component.scss'
})
export class VerifyEnrollmentComponent implements OnInit {
  verify = {
    'status': false,
    'message': '',
    'available_spaces': '',
  };
  loadProcess: boolean = true;
  constructor(
          @Inject(MAT_DIALOG_DATA) public dialogData: any,
          private enrollmentStudentsService: EnrollmentStudentsService,
          private dialogRef: MatDialogRef<VerifyEnrollmentComponent>,
  ) {
  }

  ngOnInit(): void {
    this.loadProcess = true;
    this.enrollmentStudentsService.verifyAvailable(this.dialogData.group_id).subscribe({
      next: (response) => {
        this.verify = response;
        this.loadProcess = false;
      }, error: () => {
        this.loadProcess = false;
      }
    });
  }

  verifyEnrollment(status: boolean): void {
    this.loadProcess = true;
    const statusString = status ? 'accept':'denied';
    this.enrollmentStudentsService.acceptEnrollment(this.dialogData.id, { status: statusString }).subscribe({
      next: (response) => {
        if (response.status) {
          this.dialogRef.close(response);
          this.loadProcess = false
        }
      }, error: () => {
        this.loadProcess = false;
      }
    });
  }
}
