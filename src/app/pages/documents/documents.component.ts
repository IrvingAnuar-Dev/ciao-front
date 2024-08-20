import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTooltip } from '@angular/material/tooltip';
import { NgClass } from '@angular/common';
import { DialogService } from '../../_shared/modal/dialog.service';
import { MatDialogConfig } from '@angular/material/dialog';
import { UploadDocumentComponent } from './upload-document/upload-document.component';
import { Utils } from '../../_core/utils/Utils';
import { DocumentService, LocalStorageService } from '@services';
import { PdfViewerComponent } from '../../_view/pdf-viewer/pdf-viewer.component';
import { BtnColorDirective } from '../../_core/directives/btn-color.directive';
import { AlertBannerComponent } from '../../_shared/alert-banner/alert-banner.component';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [
    MatTooltip,
    NgClass,
    BtnColorDirective,
    AlertBannerComponent
  ],
  templateUrl: './documents.component.html',
  styleUrl: './documents.component.scss'
})
export class DocumentsComponent implements OnInit {
  @ViewChild('alertBannerComponent') alertBannerComponent: AlertBannerComponent;

  documents: any[] = [
    { name: 'Cedula', type: 'Cedula', upload: '' },
    { name: 'Curp', type: 'Curp', upload: '', },
    { name: 'Acta de Nacimiento', type: 'Acta de Nacimiento', upload: '' },
    { name: 'INE', type: 'INE', upload: '' },
    { name: 'Carta Pasante', type: 'Carta Pasante', upload: '', }
  ];

  viewTable: boolean = true;
  loadProcess: boolean = false;
  documentsAll: any[] = [];
  isAdmin: boolean = false;
  isStudent: boolean = false;

  constructor(
          private dialogService: DialogService,
          private documentService: DocumentService,
          private localStorageService: LocalStorageService
          ) {}

  ngOnInit(): void {
    if (this.localStorageService.isAdmin) {
      this.isAdmin = true;
      this.viewAdmin();
      return;
    }
    if (this.localStorageService.isStudent) {
      this.isStudent = true;
      this.viewStudent();
    }
  }

  private viewAdmin(): void {
    this.documentService.getAll().subscribe({
      next: (data) => {
        this.documentsAll = data.document;
      },
      complete: () => { this.loadProcess = false;},
      error: () => { this.loadProcess = false;}
    });
  }

  private viewStudent(): void {
    this.loadProcess = true;
    this.documentService.getByUser().subscribe({
      next: (data) => {
        this.documentsAll = data.document;
        this.documents = this.documents.map(val => {
          const search = this.documentsAll.some(document => document.type == val.type);
          if (search) {
            val = this.documentsAll.find(document => document.type == val.type);
          }
          val.upload = search;
          return { ...val };
        });
      },
      complete: () => { this.loadProcess = false;},
      error: () => { this.loadProcess = false;}
    });
  }

  uploadDocument(document): void {
    const config: MatDialogConfig<any> = {
      width: '50%',
      data: {
        title: 'Cargar Archivo ' + document.type,
        dialogData: {
          action: 'upload',
          item: document
        }
      }
    };

    const dialogRef = this.dialogService.open(UploadDocumentComponent, config);
    dialogRef.afterClosed().subscribe(result => {
      if (Utils.isObject(result)) {
        const document = result.data;
        this.documentsAll = this.documentsAll.filter(val => val.type !== document.type);
        this.documentsAll.push(document);

        this.documents = this.documents.map(val => {
          const search = this.documentsAll.some(document => document.type == val.type);
          if (search) {
            val = this.documentsAll.find(document => document.type == val.type);
          }
          val.upload = search;
          return { ...val };
        });

        this.alertBannerComponent.setMessage('Documento cargado con exito', 'success');
      }
    });
  }

  showTestViewerPDF(document): void {
    if (!document.upload) {
      this.alertBannerComponent.setMessage('Aún no se ha cargado el archivo', 'error');
      return;
    }

    let dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = false;
    dialogConfig.autoFocus = true;
    dialogConfig.width = '90%';
    dialogConfig.data = {
      title: 'Ver Archivo ' + document.name,
      dialogData: { action: 'view', item: document }
    };
    this.dialogService.open(PdfViewerComponent, dialogConfig);
  }

  changeView(type: string): void {
    this.viewTable = type === 'table';
  }

}
