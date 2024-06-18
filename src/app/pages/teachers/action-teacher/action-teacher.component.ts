import { Component, Input, OnInit } from '@angular/core';
import { BtnColorDirective } from '../../../_core/directives/btn-color.directive';
import { MatDialogClose, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-action-teacher',
  standalone: true,
  imports: [
    BtnColorDirective,
    MatDialogClose
  ],
  templateUrl: './action-teacher.component.html',
  styleUrl: './action-teacher.component.scss'
})
export class ActionTeacherComponent implements OnInit {
  @Input() dialogData: any;

  constructor(
          private dialogRef: MatDialogRef<ActionTeacherComponent>,
  ) { }

  ngOnInit(): void {
    console.log(this.dialogData);
  }
}
