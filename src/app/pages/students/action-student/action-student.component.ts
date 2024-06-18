import { Component, Input, OnInit } from '@angular/core';
import { BtnColorDirective } from '../../../_core/directives/btn-color.directive';
import { MatDialogClose, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-action-student',
  standalone: true,
  imports: [
    BtnColorDirective,
    MatDialogClose
  ],
  templateUrl: './action-student.component.html',
  styleUrl: './action-student.component.scss'
})
export class ActionStudentComponent implements OnInit {
  @Input() dialogData: any;

  constructor(
          private dialogRef: MatDialogRef<ActionStudentComponent>,
  ) { }

  ngOnInit(): void {
    console.log(this.dialogData);
  }
}
