import { Component, Input, OnInit } from '@angular/core';
import { BtnColorDirective } from '../../../_core/directives/btn-color.directive';
import { MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TableActions } from '../../../_shared/table/TableActions';
import { GroupService } from '@services';
import { CsInputDirective } from '../../../_core/directives/cs-input.directive';

@Component({
  selector: 'app-action-group',
  standalone: true,
    imports: [
        BtnColorDirective,
        MatDialogClose,
        CsInputDirective,
        ReactiveFormsModule
    ],
  templateUrl: './action-group.component.html',
  styleUrl: './action-group.component.scss'
})
export class ActionGroupComponent implements OnInit {
    @Input() dialogData: any;

    formGroup: FormGroup;
    loadProcess: boolean = false;

    constructor(
            private dialogRef: MatDialogRef<ActionGroupComponent>,
            private groupService: GroupService,
    ) { }

    ngOnInit(): void {
        const { action, item } = this.dialogData;

        this.formGroup = new FormGroup({
            course: new FormControl('', [ Validators.required ]),
            description: new FormControl('', [ Validators.required ]),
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
        this.groupService.create(params).subscribe({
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
