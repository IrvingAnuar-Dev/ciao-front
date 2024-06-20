import { Component, Input, OnInit } from '@angular/core';
import { BtnColorDirective } from '../../../_core/directives/btn-color.directive';
import { MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TableActions } from '../../../_shared/table/TableActions';
import { StudentService } from '@services';
import { CsInputDirective } from '../../../_core/directives/cs-input.directive';

const password_base = '1234567';

@Component({
  selector: 'app-action-student',
  standalone: true,
  imports: [
    BtnColorDirective,
    MatDialogClose,
    ReactiveFormsModule,
    CsInputDirective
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
          private studentService: StudentService,
  ) { }

  ngOnInit(): void {
    const { action, item } = this.dialogData;

    this.formGroup = new FormGroup({
      email: new FormControl('', [ Validators.required ]),
      name: new FormControl('', [ Validators.required ]),
      id_role: new FormControl('', [ Validators.required ]),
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
    params['password'] = password_base;
    params['role'] = {
      'id': parseInt(params.id_role)
    };

    this.studentService.create(params).subscribe({
      next: (response) => {
        console.log(response);
        // if (response.status) {
        //   this.dialogRef.close(response);
        //   this.passwordService.sendMail(newUser).subscribe(() => {});
        // }
      },
      complete: () => {  this.loadProcess = false; },
      error: () => {
        this.loadProcess = false;
      }
    });
  }
}
