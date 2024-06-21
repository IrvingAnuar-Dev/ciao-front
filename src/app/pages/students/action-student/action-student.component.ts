import { Component, Input, OnInit } from '@angular/core';
import { BtnColorDirective } from '../../../_core/directives/btn-color.directive';
import { MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TableActions } from '../../../_shared/table/TableActions';
import { StudentService, UserService } from '@services';
import { CsInputDirective } from '../../../_core/directives/cs-input.directive';
import { MatProgressBar } from '@angular/material/progress-bar';
import { NgIf } from '@angular/common';

const password_base = '1234567';

@Component({
  selector: 'app-action-student',
  standalone: true,
  imports: [
    BtnColorDirective,
    MatDialogClose,
    ReactiveFormsModule,
    CsInputDirective,
    MatProgressBar,
    NgIf
  ],
  templateUrl: './action-student.component.html',
  styleUrl: './action-student.component.scss'
})
export class ActionStudentComponent implements OnInit {
  @Input() dialogData: any;

  formGroup: FormGroup;
  loadProcess: boolean = false;

  constructor(
          private dialogRef: MatDialogRef<ActionStudentComponent>,
          private userService: UserService,
  ) { }

  ngOnInit(): void {
    const { action, item } = this.dialogData;

    this.formGroup = new FormGroup({
      email: new FormControl('', [ Validators.required ]),
      name: new FormControl('', [ Validators.required ]),
      role_id: new FormControl('', [ Validators.required ]),
    });

    if (action === TableActions.edit) {
      this.formGroup.patchValue(item);
    }
  }

  onSubmit(): void {
    if (this.formGroup.invalid) {
      return;
    }

    this.loadProcess = true;

    if (this.dialogData.action === TableActions.add) {
      return this.add(this.formGroup.value);
    }

    const { id } = this.dialogData.item;

    // this.update(id, this.formGroup.value);
  }

  private add(params): void {
    params['password'] = '123456';
    const paramsAll = {
      users: params,
      teacherForm: {
        first_name: '',
        last_name: '',
        curp: '',
        ine: '',
        cedula: '',
        phone: '',
      },
      studentForm: {
        first_name: '',
        last_name: '',
        phone: '',
      }
    };

    this.userService.createUser(paramsAll).subscribe({
      next: (response) => {
        if (response.status) {
          this.dialogRef.close(response);
        }
      },
      complete: () => {  this.loadProcess = false; },
      error: () => {
        this.loadProcess = false;
      }
    });
  }
}
