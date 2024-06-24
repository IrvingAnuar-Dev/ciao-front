import { Component, Input, OnInit } from '@angular/core';
import { TableActions } from '../../../../_shared/table/TableActions';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DialogService } from '../../../../_shared/modal/dialog.service';
import { MatDialog, MatDialogClose, MatDialogConfig } from '@angular/material/dialog';
import { CourseModuleService } from '@services';
import { Utils } from '../../../../_core/utils/Utils';
import { ActionModuleComponent } from '../action-module/action-module.component';
import { BtnColorDirective } from '../../../../_core/directives/btn-color.directive';
import { FilterPipe } from '../../../../_core/pipes/filter.pipe';
import { MatMenu, MatMenuTrigger } from '@angular/material/menu';
import { MatProgressBar } from '@angular/material/progress-bar';
import { NgClass, NgIf } from '@angular/common';
import { Modal } from '../../../../_core/utils/Modal';
import { ViewThemeComponent } from '../../theme/view-theme/view-theme.component';

@Component({
  selector: 'app-view-module',
  standalone: true,
  imports: [
    BtnColorDirective,
    FilterPipe,
    MatDialogClose,
    MatMenu,
    MatProgressBar,
    NgIf,
    ReactiveFormsModule,
    FormsModule,
    NgClass,
    MatMenuTrigger
  ],
  templateUrl: './view-module.component.html',
  styleUrl: './view-module.component.scss'
})
export class ViewModuleComponent implements OnInit{
  modules: any[] = [];
  searchText: string;
  viewTable: boolean = true;
  actions = TableActions;
  selectItem: any;

  @Input() dialogData: any;

  formGroup: FormGroup;
  loadProcess: boolean = false;

  constructor(
          private dialogService: DialogService,
          private courseModuleService: CourseModuleService,
          public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    const { action, item } = this.dialogData;

    this.loadProcess = true;
    this.courseModuleService.getByCourse(item.id).subscribe({
      next: (data) => {
        this.modules = data;
      },
      complete: () => { this.loadProcess = false; },
      error: () => { this.loadProcess = false; }
    });
  }

  setItem(item): void {
    this.selectItem = item;
  }

  actionModule(action: string): void {
    if (action === TableActions.edit && this.selectItem === undefined) return;
    const title: string = action === TableActions.add ? 'Nuevo Modulo' : 'Editar Modulo ' + this.selectItem.nombre;

    const config: MatDialogConfig<any> = {
      width: '50%',
      disableClose: true,
      data: {
        title: title,
        dialogData: {
          action: action,
          item: this.selectItem,
          course: this.dialogData.item
        }
      }
    };

    const dialogRef = this.dialogService.open(ActionModuleComponent, config);
    dialogRef.afterClosed().subscribe(result => {
      if (Utils.isObject(result)) {
        if (result.status) {
          if (action === this.actions.add) {
            this.modules.push(result.data);
          } else {

          }
        }
      }
    });
  }

  viewThemes(): void {
    const config: MatDialogConfig<any> = {
      width: '50%',
      disableClose: true,
      data: {
        title: 'Ver Temas del Modulo ' + this.selectItem.name,
        dialogData: {
          action: 'view',
          item: this.selectItem,
          group: this.dialogData.item
        }
      }
    };

    this.dialogService.open(ViewThemeComponent, config);
  }

  deleteItem(): void {
    const item = this.selectItem;
    if (item === undefined) {
      return;
    }
    Modal.confirmationDialog(this.dialog, {
      title: '¿Estás seguro?',
      message: 'Esto realizará una acción irreversible.',
    }).afterClosed().subscribe((result: boolean) => {
      if (result) {
        this.loadProcess = true;
        this.courseModuleService.delete(item.id).subscribe({
          next: (response) => {
            if (response.status) {
              const index = this.modules.findIndex(student => student.id === item.id);
              if (index !== -1) {
                this.modules.splice(index, 1);
              }
            }
          },
          complete: () => { this.loadProcess = false; },
          error: () => { this.loadProcess = false; }
        });
      }
    });
  }

  changeView(type: string): void {
    this.viewTable = type === 'table';
  }
}
