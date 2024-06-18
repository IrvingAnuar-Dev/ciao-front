import { Component } from '@angular/core';
import { NgClass } from '@angular/common';
import { FilterPipe } from '../../_core/pipes/filter.pipe';
import { FormsModule } from '@angular/forms';
import { Course, COURSES } from './groups.mockup';
import { BtnColorDirective } from '../../_core/directives/btn-color.directive';
import { MatMenu, MatMenuTrigger } from '@angular/material/menu';

@Component({
  selector: 'app-groups',
  standalone: true,
  imports: [
    NgClass,
    FilterPipe,
    FormsModule,
    BtnColorDirective,
    MatMenu,
    MatMenuTrigger
  ],
  templateUrl: './groups.component.html',
  styleUrl: './groups.component.scss'
})
export class GroupsComponent {
  groups: Course[] = COURSES;
  searchText: string;
  viewTable: boolean = true;

  ngOnInit(): void {
  }

  changeView(type: string): void {
    this.viewTable = type === 'table';
  }
}
