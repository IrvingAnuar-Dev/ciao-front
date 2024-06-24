import { Component, Input, OnInit } from '@angular/core';
import { BtnColorDirective } from '../../../../_core/directives/btn-color.directive';
import { CsInputDirective } from '../../../../_core/directives/cs-input.directive';
import { MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CourseThemeService } from '@services';
import { TableActions } from '../../../../_shared/table/TableActions';

@Component({
  selector: 'app-action-theme',
  standalone: true,
  imports: [
    BtnColorDirective,
    CsInputDirective,
    MatDialogClose,
    ReactiveFormsModule
  ],
  templateUrl: './action-theme.component.html',
  styleUrl: './action-theme.component.scss'
})
export class ActionThemeComponent  implements OnInit{
  @Input() dialogData: any;

  formGroup: FormGroup;
  loadProcess: boolean = false;

  constructor(
          private dialogRef: MatDialogRef<ActionThemeComponent>,
          private courseThemeService: CourseThemeService,
  ) { }

  ngOnInit(): void {
    const { action, item, module } = this.dialogData;

    this.formGroup = new FormGroup({
      name: new FormControl('', [ Validators.required ]),
      description: new FormControl('', [ Validators.required ]),
      course_module_id: new FormControl('', [ Validators.required ]),
    });

    this.formGroup.get('course_module_id').setValue(module.id);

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
    this.courseThemeService.create(params).subscribe({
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


