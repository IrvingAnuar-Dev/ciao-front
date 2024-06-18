import { Component } from '@angular/core';
import { MatTooltip } from '@angular/material/tooltip';
import { NgClass } from '@angular/common';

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
export class DocumentsComponent {
  documents: Documents[] = [
    { name: 'Cedula', document: 'Project 1', upload: 'High' },
    { name: 'Curp', document: 'Acme GTM', upload: 'Low', },
    { name: 'Acta de Nacimiento', document: 'Acme GTM', upload: 'High' },
    { name: 'INE', document: 'Website launch', upload: 'Low' },
    { name: 'Carta Pasante', document: 'Bug fixes', upload: 'Medium', }
  ];
  viewTable: boolean = true;

  uploadDocument(document: Documents): void {
    console.log(document);
  }

  changeView(type: string): void {
    this.viewTable = type === 'table';
  }
}
