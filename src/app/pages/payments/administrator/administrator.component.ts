import { Component, OnInit } from '@angular/core';
import { initFlowbite } from 'flowbite';
import { DialogService } from '../../../_shared/modal/dialog.service';
import { PaymentService } from '@services';
import { BtnColorDirective } from '../../../_core/directives/btn-color.directive';
import { MatTooltip } from '@angular/material/tooltip';
import { MatDialogConfig } from '@angular/material/dialog';
import { PdfViewerComponent } from '../../../_view/pdf-viewer/pdf-viewer.component';
import { MatProgressBar } from '@angular/material/progress-bar';
import { NgForOf, NgIf } from '@angular/common';

@Component({
  selector: 'app-administrator',
  standalone: true,
  imports: [
    BtnColorDirective,
    MatTooltip,
    MatProgressBar,
    NgIf,
    NgForOf
  ],
  templateUrl: './administrator.component.html',
  styleUrl: './administrator.component.scss'
})
export class AdministratorComponent implements OnInit {
  loadProcess: boolean = false;
  paymentsAll: any[] = [];
  searchText: string;
  constructor(
          private dialogService: DialogService,
          private documentService: PaymentService
  ) {}

  ngOnInit(): void {
    initFlowbite();

    this.loadProcess = true;
    this.documentService.getAll().subscribe({
      next: (data) => {
        this.paymentsAll = data.payments.map(val => {
          return { ...val, isOpen: false };
        });
        console.log(this.paymentsAll);
      },
      complete: () => { this.loadProcess = false;},
      error: () => { this.loadProcess = false;}
    });
  }

  toggleItem(index: number): void {
    this.paymentsAll[index].isOpen = !this.paymentsAll[index].isOpen;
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
