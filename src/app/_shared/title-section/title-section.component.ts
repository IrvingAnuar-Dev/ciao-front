import { Component, Input, OnInit } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-title',
  templateUrl: './title-section.component.html',
  styleUrls: [ './title-section.component.scss' ],
  standalone: true,
  imports: [
    NgIf
  ]
})
export class TitleSectionComponent implements OnInit {
  @Input({ required: true }) title: string;
  @Input() icon: string;

  constructor() { }

  ngOnInit(): void {
  }

}
