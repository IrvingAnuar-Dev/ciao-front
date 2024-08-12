import { Component, OnInit } from '@angular/core';
import { CardCopyComponent } from './card-copy/card-copy.component';
import { DialogService } from '../../_shared/modal/dialog.service';
import { LocalStorageService, PaymentService } from '@services';
import { MatDialogConfig } from '@angular/material/dialog';
import { Utils } from '../../_core/utils/Utils';
import { UploadPaymentComponent } from './upload-payment/upload-payment.component';
import { MatTooltip } from '@angular/material/tooltip';
import { PdfViewerComponent } from '../../_view/pdf-viewer/pdf-viewer.component';
import { BtnColorDirective } from '../../_core/directives/btn-color.directive';
import { MatProgressBar } from '@angular/material/progress-bar';
import { NgIf } from '@angular/common';
import { initFlowbite } from 'flowbite';

@Component({
  selector: 'app-payments-students',
  standalone: true,
  imports: [
    CardCopyComponent,
    MatTooltip,
    BtnColorDirective,
    MatProgressBar,
    NgIf
  ],
  templateUrl: './payments-students.component.html',
  styleUrl: './payments-students.component.scss'
})
export class PaymentsStudentsComponent implements OnInit {
  userData: any;
  isAdmin: boolean = false;
  isStudent: boolean = false;
  loadProcess: boolean = false;
  paymentsAll : any[] = [];
  payment = {
    name_file: 'Comprobante',
    status_field: 'Sin cargar',
    not_file: true,
  };

  constructor(
          private dialogService: DialogService,
          private documentService: PaymentService,
          private localStorageService: LocalStorageService
  ) {}

  ngOnInit(): void {
    this.userData = this.localStorageService.getUserData;

    if (this.userData.role.code === 'admin') {
      this.isAdmin = true;
      this.viewAdmin();
      return;
    }
    if (this.userData.role.code === 'student') {
      this.isStudent = true;
      this.viewStudent();
    }

    initFlowbite();
  }

  private viewAdmin(): void {
    this.loadProcess = true;
    this.documentService.getAll().subscribe({
      next: (data) => {
        this.paymentsAll = data.payments;
      },
      complete: () => { this.loadProcess = false;},
      error: () => { this.loadProcess = false;}
    });
  }

  private viewStudent(): void {
    this.loadProcess = true;
    this.documentService.getByUser().subscribe({
      next: (data) => {
        if (data.status) {
          this.payment = data.document;
        }
      },
      complete: () => { this.loadProcess = false;},
      error: () => { this.loadProcess = false;}
    });
  }

  uploadDocument(): void {
    const config: MatDialogConfig<any> = {
      width: '50%',
      disableClose: true,
      data: {
        title: 'Cargar Archivo de Pago',
        dialogData: {
          action: 'upload',
          item: ''
        }
      }
    };

    const dialogRef = this.dialogService.open(UploadPaymentComponent, config);
    dialogRef.afterClosed().subscribe(result => {
      if (Utils.isObject(result)) {
        this.payment = result.data
      }
    });
  }

  showTestViewerPDF(document): void {
    if (document.hasOwnProperty('not_file')){
      return
    }
    const nameFile = document.name ?? document.name_file;
    let dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = false;
    dialogConfig.autoFocus = true;
    dialogConfig.width = '90%';
    dialogConfig.data = {
      title: 'Ver Archivo de Pago de ' + nameFile,
      dialogData: {
        action: 'payments',
        item: document
      }
    };
    this.dialogService.open(PdfViewerComponent, dialogConfig);
  }

}
