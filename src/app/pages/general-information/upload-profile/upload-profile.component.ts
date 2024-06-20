import { Component, Input, OnInit } from '@angular/core';
import { BtnColorDirective } from '../../../_core/directives/btn-color.directive';
import { MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { UploadFileComponent } from '../../../_shared/upload-file/upload-file.component';
import { UploadImageComponent } from '../../../_shared/upload-image/upload-image.component';

@Component({
  selector: 'app-upload-profile',
  standalone: true,
  imports: [
    BtnColorDirective,
    MatDialogClose,
    UploadFileComponent,
    UploadImageComponent
  ],
  templateUrl: './upload-profile.component.html',
  styleUrl: './upload-profile.component.scss'
})
export class UploadProfileComponent implements OnInit {
  @Input() dialogData: any;

  constructor(
          private dialogRef: MatDialogRef<UploadProfileComponent>,
  ) { }

  ngOnInit(): void {
    console.log(this.dialogData);
  }
}
