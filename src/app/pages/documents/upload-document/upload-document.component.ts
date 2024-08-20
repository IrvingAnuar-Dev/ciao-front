import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { BtnColorDirective } from '../../../_core/directives/btn-color.directive';
import { MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { UploadFileComponent } from '../../../_shared/upload-file/upload-file.component';
import { DocumentService } from '@services';
import { AlertBannerComponent } from '../../../_shared/alert-banner/alert-banner.component';

@Component({
  selector: 'app-upload-document',
  standalone: true,
  imports: [
    BtnColorDirective,
    MatDialogClose,
    UploadFileComponent,
    AlertBannerComponent
  ],
  templateUrl: './upload-document.component.html',
  styleUrl: './upload-document.component.scss'
})
export class UploadDocumentComponent implements OnInit {
  @ViewChild('uploadFileComponent', { static: true }) uploadFileComponent: UploadFileComponent;
  @ViewChild('alertBannerComponent') alertBannerComponent: AlertBannerComponent;

  @Input() dialogData: any;
  loadProcess: boolean = false;

  constructor(
          private dialogRef: MatDialogRef<UploadDocumentComponent>,
          private documentService: DocumentService,
  ) { }

  ngOnInit(): void { }

  onSubmit(): void {
    if (this.uploadFileComponent.files.length === 0) {
      return;
    }
    const params = this.uploadFileComponent.buildFormData;
    const dataForm = {
      type:this.dialogData.item.type,
    }
    params.append('data', JSON.stringify(dataForm));

    this.loadProcess = true;
    this.documentService.create(params).subscribe({
      next: (data) => {
        if (data.status) {
          return this.dialogRef.close(data);
        }

        this.alertBannerComponent.setMessage(data.message, 'error');
      },
      complete: () => { this.loadProcess = false;},
      error: () => {
        this.loadProcess = false;
        this.alertBannerComponent.setMessage('Ocurrio un Error Inesperado, Intente mas tarde', 'error');
      }
    });
  }
}
