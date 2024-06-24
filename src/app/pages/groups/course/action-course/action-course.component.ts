import { Component, Input, OnInit } from '@angular/core';
import { BtnColorDirective } from '../../../../_core/directives/btn-color.directive';
import { CsInputDirective } from '../../../../_core/directives/cs-input.directive';
import { MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CourseService } from '@services';
import { TableActions } from '../../../../_shared/table/TableActions';

@Component({
  selector: 'app-action-course',
  standalone: true,
    imports: [
        BtnColorDirective,
        CsInputDirective,
        MatDialogClose,
        ReactiveFormsModule
    ],
  templateUrl: './action-course.component.html',
  styleUrl: './action-course.component.scss'
})
export class ActionCourseComponent implements OnInit{
    @Input() dialogData: any;

    formGroup: FormGroup;
    loadProcess: boolean = false;

    constructor(
            private dialogRef: MatDialogRef<ActionCourseComponent>,
            private courseService: CourseService,
    ) { }

    ngOnInit(): void {
        const { action, item, group } = this.dialogData;

        this.formGroup = new FormGroup({
            name: new FormControl('', [ Validators.required ]),
            description: new FormControl('', [ Validators.required ]),
            group_id: new FormControl('', [ Validators.required ]),
        });

        this.formGroup.get('group_id').setValue(group.id);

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
        this.courseService.create(params).subscribe({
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
