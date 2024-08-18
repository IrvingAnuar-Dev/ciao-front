import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { MatDialogClose, MatDialogRef } from '@angular/material/dialog';
import { PaymentService } from '@services';
import { UploadFileComponent } from '../../../_shared/upload-file/upload-file.component';
import { BtnColorDirective } from '../../../_core/directives/btn-color.directive';

@Component({
  selector: 'app-upload-document',
  standalone: true,
  imports: [
    BtnColorDirective,
    MatDialogClose,
    UploadFileComponent
  ],
  templateUrl: './upload-payment.component.html',
  styleUrl: './upload-payment.component.scss'
})
export class UploadPaymentComponent implements OnInit {
  @ViewChild('uploadFileComponent', { static: true }) uploadFileComponent: UploadFileComponent;

  @Input() dialogData: any;
  loadProcess: boolean = false;

  constructor(
          private dialogRef: MatDialogRef<UploadPaymentComponent>,
          private documentService: PaymentService,
  ) { }

  ngOnInit(): void { }

  onSubmit(): void {
    if (this.uploadFileComponent.files.length === 0) {
      return;
    }

    const params = this.uploadFileComponent.buildFormData;
    const { id, type_payment } = this.dialogData.item;
    console.log(this.dialogData);
    params.append('payment_id', id);
    params.append('type_payment', type_payment);

    this.loadProcess = true;
    this.documentService.create(params).subscribe({
      next: (data) => {
        if (data.status) {
          this.dialogRef.close(data);
        }
      },
      complete: () => { this.loadProcess = false;},
      error: () => { this.loadProcess = false;}
    });
  }
}
