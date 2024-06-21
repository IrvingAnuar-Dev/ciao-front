import { Component, OnInit } from '@angular/core';
import { MatTooltip } from '@angular/material/tooltip';
import { NgClass } from '@angular/common';
import { DialogService } from '../../../_shared/modal/dialog.service';
import { MatDialogConfig } from '@angular/material/dialog';
import { UploadDocumentComponent } from './upload-document/upload-document.component';
import { Utils } from '../../../_core/utils/Utils';
import { DocumentService } from '@services';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [
    MatTooltip,
    NgClass
  ],
  templateUrl: './documents.component.html',
  styleUrl: './documents.component.scss'
})
export class DocumentsComponent implements OnInit {
  documents: any[] = [
    { name: 'Cedula', type: 'Cedula', upload: '' },
    { name: 'Curp', type: 'Curp', upload: '', },
    { name: 'Acta de Nacimiento', type: 'Acta de Nacimiento', upload: '' },
    { name: 'INE', type: 'WINE', upload: '' },
    { name: 'Carta Pasante', type: 'Carta Pasante', upload: '', }
  ];
  viewTable: boolean = true;
  loadProcess: boolean = false;
  documentsAll = [];
  constructor(
          private dialogService: DialogService,
          private documentService: DocumentService,
          ) {}

  ngOnInit(): void {
    this.loadProcess = true;
    this.documentService.getByUser().subscribe({
      next: (data) => {
        this.documentsAll = data.document;
        this.documents = this.documents.map(val => {
          val.upload = this.documentsAll.some(document => document.type == val.type);
          return { ...val };
        });
      },
      complete: () => { this.loadProcess =false;},
      error: () => { this.loadProcess =false;}
    });
  }

  uploadDocument(document): void {
    const config: MatDialogConfig<any> = {
      width: '50%',
      disableClose: true,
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
          val.upload = this.documentsAll.some(document => document.type == val.type);
          return { ...val };
        });
      }
    });
  }

  changeView(type: string): void {
    this.viewTable = type === 'table';
  }

}
