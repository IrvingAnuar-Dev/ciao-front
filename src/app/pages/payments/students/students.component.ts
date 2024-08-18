import { Component, OnInit, ViewChild } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { DialogService } from '../../../_shared/modal/dialog.service';
import { PaymentService } from '@services';
import { MatProgressBar } from '@angular/material/progress-bar';
import { CardCopyComponent } from '../card-copy/card-copy.component';
import { MatTooltip } from '@angular/material/tooltip';
import { MatDialogConfig } from '@angular/material/dialog';
import { UploadPaymentComponent } from '../upload-payment/upload-payment.component';
import { Utils } from '../../../_core/utils/Utils';
import { PdfViewerComponent } from '../../../_view/pdf-viewer/pdf-viewer.component';
import { NgForOf, NgIf } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { FilterPipe } from '../../../_core/pipes/filter.pipe';
import { AlertBannerComponent } from '../../../_shared/alert-banner/alert-banner.component';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [
    MatProgressBar,
    CardCopyComponent,
    MatTooltip,
    NgIf,
    NgForOf,
    ReactiveFormsModule,
    FormsModule,
    FilterPipe,
    AlertBannerComponent
  ],
  templateUrl: './students.component.html',
  styleUrl: './students.component.scss'
})
export class StudentsComponent implements OnInit {
  @ViewChild('alertBannerComponent') alertBannerComponent: AlertBannerComponent;

  loadProcess: boolean = false;
  payment: any[] = [];
  searchText: string;
  constructor(
          private dialogService: DialogService,
          private documentService: PaymentService
  ) {}

  ngOnInit(): void {
    initFlowbite();

    this.loadProcess = true;
    this.documentService.getByUser().subscribe({
      next: (data) => {
        if (data.status) {
          this.payment = data.document.map((val, index) => {
            return { ...val, isOpen: index === 0 }; // El primer elemento tendrá isOpen: true
          });
          console.log(this.payment);
        }
      },
      complete: () => { this.loadProcess = false;},
      error: () => { this.loadProcess = false;}
    });
  }

  uploadDocument(document, indexGroup, indexPayment): void {
    const config: MatDialogConfig<any> = {
      width: '50%',
      disableClose: true,
      data: {
        title: 'Cargar Archivo de Pago: ' + document.type_payment,
        dialogData: {
          action: 'upload',
          item: document
        }
      }
    };

    const dialogRef = this.dialogService.open(UploadPaymentComponent, config);
    dialogRef.afterClosed().subscribe(result => {
      if (Utils.isObject(result)) {
        this.payment[indexGroup].payments[indexPayment].path = result.data.path;
      }
    });
  }

  toggleItem(index: number): void {
    this.payment[index].isOpen = !this.payment[index].isOpen;
  }
  
  showTestViewerPDF(document): void {
    if (document.hasOwnProperty('upload') && document.upload === 'No Cargado') {
      return this.alertBannerComponent.setMessage('No ah cargado el comprobante', 'error')
    }

    const nameFile = document.name ?? document.name_file;
    let dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = false;
    dialogConfig.autoFocus = true;
    dialogConfig.width = '90%';
    dialogConfig.data = {
      title: 'Ver Archivo de Pago de ' + nameFile,
      dialogData: { action: 'payments', item: document }
    };
    this.dialogService.open(PdfViewerComponent, dialogConfig);
  }
}
