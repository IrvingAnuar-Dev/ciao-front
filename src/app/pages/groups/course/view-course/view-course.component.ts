import { Component, Input, OnInit } from '@angular/core';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDialog, MatDialogClose, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { CourseService } from '@services';
import { BtnColorDirective } from '../../../../_core/directives/btn-color.directive';
import { FilterPipe } from '../../../../_core/pipes/filter.pipe';
import { MatMenu, MatMenuTrigger } from '@angular/material/menu';
import { MatProgressBar } from '@angular/material/progress-bar';
import { NgClass, NgIf } from '@angular/common';
import { TableActions } from '../../../../_shared/table/TableActions';
import { Utils } from '../../../../_core/utils/Utils';
import { ActionCourseComponent } from '../action-course/action-course.component';
import { DialogService } from '../../../../_shared/modal/dialog.service';
import { ViewModuleComponent } from '../../module/view-module/view-module.component';
import { Modal } from '../../../../_core/utils/Modal';

@Component({
  selector: 'app-view-course',
  standalone: true,
  imports: [
    BtnColorDirective,
    FilterPipe,
    MatMenu,
    MatProgressBar,
    NgIf,
    ReactiveFormsModule,
    FormsModule,
    NgClass,
    MatMenuTrigger,
    MatDialogClose
  ],
  templateUrl: './view-course.component.html',
  styleUrl: './view-course.component.scss'
})
export class ViewCourseComponent implements OnInit{
  courses: any[] = [];
  searchText: string;
  viewTable: boolean = true;
  actions = TableActions;
  selectItem: any;

  @Input() dialogData: any;

  formGroup: FormGroup;
  loadProcess: boolean = false;

  constructor(
          private dialogService: DialogService,
          private dialogRef: MatDialogRef<ViewCourseComponent>,
          private courseService: CourseService,
          public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    const { action, item } = this.dialogData;

    this.loadProcess = true;
    this.courseService.getByGroup(item.id).subscribe({
      next: (data) => {
        this.courses = data;
      },
      complete: () => { this.loadProcess = false; },
      error: () => { this.loadProcess = false; }
    });
  }

  setItem(item): void {
    this.selectItem = item;
  }

  actionCourse(action: string): void {
    if (action === TableActions.edit && this.selectItem === undefined) return;
    const title: string = action === TableActions.add ? 'Nuevo Grupo':'Editar Grupo ' + this.selectItem.nombre;

    const config: MatDialogConfig<any> = {
      width: '50%',
      disableClose: true,
      data: {
        title: title,
        dialogData: {
          action: action,
          item: this.selectItem,
          group: this.dialogData.item
        }
      }
    };

    const dialogRef = this.dialogService.open(ActionCourseComponent, config);
    dialogRef.afterClosed().subscribe(result => {
      if (Utils.isObject(result)) {
        if (result.status) {
          if (action === this.actions.add) {
            this.courses.push(result.data);
          } else {

          }
        }
      }
    });
  }

  viewModules(): void {
    const config: MatDialogConfig<any> = {
      width: '50%',
      disableClose: true,
      data: {
        title: 'Ver Modulos del Curso ' + this.selectItem.name,
        dialogData: {
          action: 'view',
          item: this.selectItem,
          group: this.dialogData.item
        }
      }
    };

    this.dialogService.open(ViewModuleComponent, config);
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
        this.courseService.delete(item.id).subscribe({
          next: (response) => {
            if (response.status) {
              const index = this.courses.findIndex(student => student.id === item.id);
              if (index !== -1) {
                this.courses.splice(index, 1);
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
