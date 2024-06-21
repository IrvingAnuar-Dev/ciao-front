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

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [
    CardCopyComponent,
    MatTooltip,
    BtnColorDirective
  ],
  templateUrl: './payments.component.html',
  styleUrl: './payments.component.scss'
})
export class PaymentsComponent implements OnInit {
  userData: any;
  isAdmin: boolean = false;
  isTeacher: boolean = false;
  isStudent: boolean = false;
  loadProcess: boolean = false;
  paymentsAll : any[] = [];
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
  }

  private viewAdmin(): void {
    this.loadProcess = true;
    this.documentService.getAll().subscribe({
      next: (data) => {
        console.log(data);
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
        console.log(data);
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
        // const document = result.data;
        // this.documentsAll = this.documentsAll.filter(val => val.type !== document.type);
        // this.documentsAll.push(document);
        //
        // this.documents = this.documents.map(val => {
        //   const search = this.documentsAll.some(document => document.type == val.type);
        //   if (search) {
        //     val = this.documentsAll.find(document => document.type == val.type);
        //   }
        //   val.upload = search;
        //   return { ...val };
        // });
      }
    });
  }

  showTestViewerPDF(document): void {
    let dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = false;
    dialogConfig.autoFocus = true;
    dialogConfig.width = '90%';
    dialogConfig.data = {
      title: 'Ver Archivo de Pago de ' + document.name,
      dialogData: {
        action: 'payments',
        item: document
      }
    };
    this.dialogService.open(PdfViewerComponent, dialogConfig);
  }

}
