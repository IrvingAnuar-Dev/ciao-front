import { Component, Input, OnInit } from '@angular/core';
import { BtnColorDirective } from '../../../../_core/directives/btn-color.directive';
import { FilterPipe } from '../../../../_core/pipes/filter.pipe';
import { MatDialog, MatDialogClose, MatDialogConfig } from '@angular/material/dialog';
import { MatMenu, MatMenuTrigger } from '@angular/material/menu';
import { MatProgressBar } from '@angular/material/progress-bar';
import { NgClass, NgIf } from '@angular/common';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TableActions } from '../../../../_shared/table/TableActions';
import { DialogService } from '../../../../_shared/modal/dialog.service';
import { CourseThemeService } from '@services';
import { Utils } from '../../../../_core/utils/Utils';
import { Modal } from '../../../../_core/utils/Modal';
import { ActionThemeComponent } from '../action-theme/action-theme.component';

@Component({
  selector: 'app-view-theme',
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
  templateUrl: './view-theme.component.html',
  styleUrl: './view-theme.component.scss'
})
export class ViewThemeComponent implements OnInit{
  themes: any[] = [];
  searchText: string;
  viewTable: boolean = true;
  actions = TableActions;
  selectItem: any;

  @Input() dialogData: any;

  formGroup: FormGroup;
  loadProcess: boolean = false;

  constructor(
          private dialogService: DialogService,
          private courseThemeService: CourseThemeService,
          public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    const { action, item } = this.dialogData;

    this.loadProcess = true;
    this.courseThemeService.getByModule(item.id).subscribe({
      next: (data) => {
        this.themes = data;
      },
      complete: () => { this.loadProcess = false; },
      error: () => { this.loadProcess = false; }
    });
  }

  setItem(item): void {
    this.selectItem = item;
  }

  actionTheme(action: string): void {
    if (action === TableActions.edit && this.selectItem === undefined) return;
    const title: string = action === TableActions.add ? 'Nuevo Tema' : 'Editar Tema ' + this.selectItem.nombre;

    const config: MatDialogConfig<any> = {
      width: '50%',
      disableClose: true,
      data: {
        title: title,
        dialogData: {
          action: action,
          item: this.selectItem,
          module: this.dialogData.item
        }
      }
    };

    const dialogRef = this.dialogService.open(ActionThemeComponent, config);
    dialogRef.afterClosed().subscribe(result => {
      if (Utils.isObject(result)) {
        if (result.status) {
          if (action === this.actions.add) {
            this.themes.push(result.data);
          } else {

          }
        }
      }
    });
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
        this.courseThemeService.delete(item.id).subscribe({
          next: (response) => {
            if (response.status) {
              const index = this.themes.findIndex(student => student.id === item.id);
              if (index !== -1) {
                this.themes.splice(index, 1);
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
