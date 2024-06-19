import { Component, Input, OnInit } from '@angular/core';
import { BtnColorDirective } from '../../../_core/directives/btn-color.directive';
import { MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TableActions } from '../../../_shared/table/TableActions';
import { TeacherService } from '@services';
import { CsInputDirective } from '../../../_core/directives/cs-input.directive';

@Component({
  selector: 'app-action-teacher',
  standalone: true,
  imports: [
    BtnColorDirective,
    MatDialogClose,
    ReactiveFormsModule,
    CsInputDirective
  ],
  templateUrl: './action-teacher.component.html',
  styleUrl: './action-teacher.component.scss'
})
export class ActionTeacherComponent implements OnInit {
  @Input() dialogData: any;

  formGroup: FormGroup;
  loadProcess: boolean = false;

  constructor(
          private dialogRef: MatDialogRef<ActionTeacherComponent>,
          private teacherService: TeacherService,
  ) { }

  ngOnInit(): void {
    const { action, item } = this.dialogData;

    this.formGroup = new FormGroup({
      name: new FormControl('', [Validators.required]),
      lastName: new FormControl('', [Validators.required]),
      phone: new FormControl('', [Validators.required]),
      email: new FormControl('', [Validators.required, Validators.email]),
      curp: new FormControl('', [Validators.required]),
      cedula: new FormControl('', [Validators.required]),
      ine: new FormControl('', [Validators.required])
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
    this.teacherService.create(params).subscribe({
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

  // private update(id, params): void {
  //   this.userService.update(id, params).subscribe({
  //     next: (response) => {
  //       if (response.status) {
  //         this.dialogRef.close(response);
  //       }
  //     }, error: () => {
  //       this.loadProcess = false;
  //     }, complete: () => {}
  //   });
  // }
}
