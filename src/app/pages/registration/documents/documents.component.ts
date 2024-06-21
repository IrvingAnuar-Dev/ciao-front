import { Component, OnInit } from '@angular/core';
import { MatTooltip } from '@angular/material/tooltip';
import { NgClass } from '@angular/common';
import { DialogService } from '../../../_shared/modal/dialog.service';
import { MatDialogConfig } from '@angular/material/dialog';
import { UploadDocumentComponent } from './upload-document/upload-document.component';
import { Utils } from '../../../_core/utils/Utils';
import { DocumentService } from '@services';

interface Documents {
  name: string
  document: string
  upload: string
}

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
  documents: Documents[] = [
    { name: 'Cedula', document: 'Project 1', upload: 'High' },
    { name: 'Curp', document: 'Acme GTM', upload: 'Low', },
    { name: 'Acta de Nacimiento', document: 'Acme GTM', upload: 'High' },
    { name: 'INE', document: 'Website launch', upload: 'Low' },
    { name: 'Carta Pasante', document: 'Bug fixes', upload: 'Medium', }
  ];
  viewTable: boolean = true;
  loadProcess: boolean = false;

  constructor(
          private dialogService: DialogService,
          private documentService: DocumentService,
          ) {}

  ngOnInit(): void {
    this.loadProcess = true;
    this.documentService.getByUser().subscribe({
      next: (data) => {
        console.log(data);
      },
      complete: () => { this.loadProcess =false;},
      error: () => { this.loadProcess =false;}
    });
  }

  uploadDocument(document: Documents): void {
    console.log(document);
    // const title: string = action === TableActions.add ? 'Nuevo Usuario':'Editar Usuario ' + item.name;

    const config: MatDialogConfig<any> = {
      width: '50%',
      disableClose: true,
      data: {
        title: 'Cargar Archivo ' + document.name,
        dialogData: {
          action: 'upload',
          item: document
        }
      }
    };

    const dialogRef = this.dialogService.open(UploadDocumentComponent, config);
    dialogRef.afterClosed().subscribe(result => {
      if (Utils.isObject(result)) {
        console.log(result);
      }
    });
  }

  changeView(type: string): void {
    this.viewTable = type === 'table';
  }

}
