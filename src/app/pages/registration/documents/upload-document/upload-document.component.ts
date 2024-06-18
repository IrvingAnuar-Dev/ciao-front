import { Component, Input, OnInit } from '@angular/core';
import { BtnColorDirective } from '../../../../_core/directives/btn-color.directive';
import { MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { UploadFileComponent } from '../../../../_shared/upload-file/upload-file.component';

@Component({
  selector: 'app-upload-document',
  standalone: true,
  imports: [
    BtnColorDirective,
    MatDialogClose,
    UploadFileComponent
  ],
  templateUrl: './upload-document.component.html',
  styleUrl: './upload-document.component.scss'
})
export class UploadDocumentComponent implements OnInit {
  @Input() dialogData: any;

  constructor(
          private dialogRef: MatDialogRef<UploadDocumentComponent>,
  ) { }

  ngOnInit(): void {
    console.log(this.dialogData);
  }
}
