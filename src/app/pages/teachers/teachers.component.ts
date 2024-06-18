import { Component } from '@angular/core';
import { NgClass, NgForOf } from '@angular/common';
import { FilterPipe } from '../../_core/pipes/filter.pipe';
import { Teacher, TEACHERS } from './teachers.mockup';
import { FormsModule } from '@angular/forms';
import { MatIconButton } from '@angular/material/button';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { BtnColorDirective } from '../../_core/directives/btn-color.directive';

@Component({
  selector: 'app-teachers',
  standalone: true,
  imports: [
    NgClass,
    FilterPipe,
    FormsModule,
    MatIconButton,
    MatMenu,
    MatMenuItem,
    NgForOf,
    MatMenuTrigger,
    BtnColorDirective
  ],
  templateUrl: './teachers.component.html',
  styleUrl: './teachers.component.scss'
})
export class TeachersComponent {
  teachers: Teacher[] = TEACHERS;
  searchText: string;
  viewTable: boolean = true;

  ngOnInit(): void {
  }

  changeView(type: string): void {
    this.viewTable = type === 'table';
  }
}
