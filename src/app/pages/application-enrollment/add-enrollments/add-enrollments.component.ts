import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { NgClass, NgForOf, NgIf } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { BtnColorDirective } from '../../../_core/directives/btn-color.directive';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButton } from '@angular/material/button';
import { MatOption, MatSelect } from '@angular/material/select';
import { AlertBannerComponent } from '../../../_shared/alert-banner/alert-banner.component';
import { EnrollmentStudentsService } from '../../../_core/services/enrollment-students.service';
import { CsInputDirective } from '../../../_core/directives/cs-input.directive';
import { DiplomaService } from '@services';

@Component({
  selector: 'app-add-enrollments',
  standalone: true,
  imports: [
    NgClass,
    NgIf,
    FormsModule,
    NgForOf,
    BtnColorDirective,
    MatDialogClose,
    ReactiveFormsModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInput,
    MatButton,
    MatSelect,
    MatOption,
    AlertBannerComponent,
    CsInputDirective
  ],
  templateUrl: './add-enrollments.component.html',
  styleUrl: './add-enrollments.component.scss'
})
export class AddEnrollmentsComponent implements OnInit {
  @ViewChild('stepper') stepper: MatStepper;
  @ViewChild('alertBanner') alertBanner: AlertBannerComponent;

  @Input() dialogData: any;
  loadProcess: boolean = false;
  teachersForm: FormGroup;

  diplomas: any[] = [];
  groups: any[] = [];
  errorMessage: string | null = null;

  constructor(
          private dialogRef: MatDialogRef<AddEnrollmentsComponent>,
          private paymentsTeacherService: EnrollmentStudentsService,
          private diplomaService: DiplomaService,
          private fb: FormBuilder
  ) {
    this.teachersForm = this.fb.group({
      firstCtrl: [ '', Validators.required ],
      secondCtrl: [ '', Validators.required ],
    });
  }

  ngOnInit(): void {
    this.diplomaService.diplomaAndGroups().subscribe({
      next: (response) => {
        if (response.status) {
          this.diplomas = response.data;
          console.log(this.diplomas);
        }
      }
    });
  }

  selectDiploma(event): void {
    const value = event.source.value;
    this.groups = value.groups
  }

  enrollmentUp(): void {
    const validate = [
      this.teachersForm.valid,
    ];

    if (validate.every(isValid => isValid)) {
      this.loadProcess = true;
      const params = {
        group_id: this.teachersForm.get('secondCtrl')?.value['id'],
      };
      this.paymentsTeacherService.processEnrollment(params).subscribe({
        next: (response) => {
          if (response.status) {
            this.loadProcess = false;
            this.dialogRef.close(response);
            return this.alertBanner.setMessage(response.message, 'success');
          }

          this.alertBanner.setMessage(response.message, 'error');
        },
        error: () => {
          this.loadProcess = false;
          this.alertBanner.setMessage('Error al realizar el solicitud', 'error'
          );
        }
      });
    } else {
      this.alertBanner.setMessage(
              'Por favor, complete todos los formularios correctamente antes de proceder con la solicitud.',
              'error'
      );
    }
  }

}
