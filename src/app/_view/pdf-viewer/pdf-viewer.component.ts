import { Component, OnInit, ViewChild } from '@angular/core';
import { PdfJsViewerComponent } from 'ng2-pdfjs-viewer/src/ng2-pdfjs-viewer.component';
import { environment } from '@environment';
import { MatButton } from '@angular/material/button';
import { MatDialogActions, MatDialogClose } from '@angular/material/dialog';
import { PdfJsViewerModule } from 'ng2-pdfjs-viewer';
import { MatProgressBar } from '@angular/material/progress-bar';
import { NgIf } from '@angular/common';
import { BtnColorDirective } from '../../_core/directives/btn-color.directive';

@Component({
  selector: 'app-pdf-viewer',
  templateUrl: './pdf-viewer.component.html',
  styleUrls: [ './pdf-viewer.component.scss' ],
  standalone: true,
  imports: [ NgIf, MatProgressBar, PdfJsViewerModule, MatDialogActions, MatButton, MatDialogClose, BtnColorDirective ],
})
export class PdfViewerComponent implements OnInit {
  @ViewChild('pdfJsViewerComponent') pdfJsViewerComponent: PdfJsViewerComponent;

  src: Uint8Array | any;
  pdfAssetsPath: string = environment.pdfjsAssetsPath;
  loading: boolean = true;

  constructor() { }

  ngOnInit(): void {
    this.src = 'https://s29.q4cdn.com/175625835/files/doc_downloads/test.pdf';
    this.loading = false;
  }

}
