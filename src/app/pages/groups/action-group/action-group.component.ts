import { Component, Input, OnInit } from '@angular/core';
import { BtnColorDirective } from '../../../_core/directives/btn-color.directive';
import { MatDialogClose, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-action-group',
  standalone: true,
    imports: [
        BtnColorDirective,
        MatDialogClose
    ],
  templateUrl: './action-group.component.html',
  styleUrl: './action-group.component.scss'
})
export class ActionGroupComponent implements OnInit {
    @Input() dialogData: any;

    constructor(
            private dialogRef: MatDialogRef<ActionGroupComponent>,
    ) { }

    ngOnInit(): void {
        console.log(this.dialogData);
    }
}
