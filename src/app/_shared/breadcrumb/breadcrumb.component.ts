import { Component, Input, OnInit } from '@angular/core';
import { NgForOf } from '@angular/common';

export interface BreadcrumbItem {
  title: string;
  icon: string;
}

@Component({
  selector: 'app-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: [ './breadcrumb.component.scss' ],
  standalone: true,
  imports: [
    NgForOf
  ]
})
export class BreadcrumbComponent implements OnInit {
  @Input() items: BreadcrumbItem[] = [];

  constructor() { }

  ngOnInit(): void {
  }

}
