import { Component, OnInit } from '@angular/core';
import { DialogService } from '../../_shared/modal/dialog.service';
import { GroupService, LocalStorageService } from '@services';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { AlertBannerComponent } from '../../_shared/alert-banner/alert-banner.component';
import { BtnColorDirective } from '../../_core/directives/btn-color.directive';
import { FilterPipe } from '../../_core/pipes/filter.pipe';
import { MatAnchor } from '@angular/material/button';
import { MatMenu, MatMenuTrigger } from '@angular/material/menu';
import { MatProgressBar } from '@angular/material/progress-bar';
import { NgClass, NgIf } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ModuleComponent } from '../groups/module/module.component';
import { Utils } from '../../_core/utils/Utils';

@Component({
  selector: 'app-groups-student',
  standalone: true,
  imports: [
    AlertBannerComponent,
    BtnColorDirective,
    FilterPipe,
    MatAnchor,
    MatMenu,
    MatProgressBar,
    NgIf,
    ReactiveFormsModule,
    FormsModule,
    NgClass,
    MatMenuTrigger
  ],
  templateUrl: './groups-student.component.html',
  styleUrl: './groups-student.component.scss'
})
export class GroupsStudentComponent implements OnInit {
  groups: any[] = [];
  searchText: string;
  loadProcess: boolean = false;
  selectItem: any;
  viewTable: boolean = true;

  constructor(
          private dialogService: DialogService,
          private groupService: GroupService,
          public dialog: MatDialog,
          private localStorageService: LocalStorageService,
  ) { }

  ngOnInit(): void {
    this.loadProcess = true;
    this.groupService.byUser().subscribe({
      next: (data) => {
        if (data.status) {
          this.groups = data.data;
        }
      },
      complete: () => { this.loadProcess = false; },
      error: () => { this.loadProcess = false; }
    });
  }

  actionCourse(): void {
    const item = this.selectItem;
    if (item === undefined) {
      return;
    }

    const config: MatDialogConfig<any> = {
      width: '50%',
      data: {
        title: 'Modulos del Grupo: ' + this.selectItem.name,
        dialogData: {
          action: 'view_student',
          item: this.selectItem
        }
      }
    };

    const dialogRef = this.dialogService.open(ModuleComponent, config);
    dialogRef.afterClosed().subscribe(result => {
      if (Utils.isObject(result)) {

      }
    });
  }

  setItem(item): void {
    this.selectItem = item;
  }

  changeView(type: string): void {
    this.viewTable = type === 'table';
  }
}
