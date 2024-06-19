import { Component, OnInit } from '@angular/core';
import { NgClass, NgForOf } from '@angular/common';
import { FilterPipe } from '../../_core/pipes/filter.pipe';
import { Teacher } from './teachers.mockup';
import { FormsModule } from '@angular/forms';
import { MatIconButton } from '@angular/material/button';
import { MatMenu, MatMenuItem, MatMenuTrigger } from '@angular/material/menu';
import { BtnColorDirective } from '../../_core/directives/btn-color.directive';
import { TableActions } from '../../_shared/table/TableActions';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Utils } from '../../_core/utils/Utils';
import { Modal } from '../../_core/utils/Modal';
import { ActionTeacherComponent } from './action-teacher/action-teacher.component';
import { DialogService } from '../../_shared/modal/dialog.service';
import { ViewStudentsComponent } from './view-students/view-students.component';
import { studentsMockup } from '../students/students.mockup';
import { TeacherService } from '@services';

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
export class TeachersComponent implements OnInit{
  teachers: Teacher[] = [];
  searchText: string;
  viewTable: boolean = true;

  selectItem: any;
  actions = TableActions;

  constructor(
          private dialogService: DialogService,
          private teacherService: TeacherService,
          public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.teacherService.getAll().subscribe({
      next: (data) => {
        this.teachers = data;
        console.log(data);
      },
      complete: () => { },
      error: () => { }
    });
  }

  setItem(item): void {
    this.selectItem = item;
  }

  changeView(type: string): void {
    this.viewTable = type === 'table';
  }

  actionTeacher(action: string): void {
    if (action === TableActions.edit && this.selectItem === undefined) return;
    const title: string = action === TableActions.add ? 'Nuevo Maestro':'Editar Maestro ' + this.selectItem.nombre;

    const config: MatDialogConfig<any> = {
      width: '50%',
      disableClose: true,
      data: {
        title: title,
        dialogData: {
          action: action,
          item: this.selectItem
        }
      }
    };

    const dialogRef = this.dialogService.open(ActionTeacherComponent, config);
    dialogRef.afterClosed().subscribe(result => {
      if (Utils.isObject(result)) {
        if (result.status) {
          if (action === this.actions.add) {
            this.teachers.push(result.data);
          } else {

          }
        }
      }
    });
  }

  viewStudents(): void {
    const config: MatDialogConfig<any> = {
      width: '50%',
      disableClose: true,
      data: {
        title: 'Ver Estudiantes',
        dialogData: {
          action: 'view-students',
          item: this.selectItem
        }
      }
    };

    this.dialogService.open(ViewStudentsComponent, config);
  }

  deleteItem(): void {
    const item = this.selectItem;
    console.log(item);
    Modal.confirmationDialog(this.dialog, {
      title: '¿Estás seguro?',
      message: 'Esto realizará una acción irreversible.',
    }).afterClosed().subscribe((result: boolean) => {
      if (result) {
        // this.userService.delete(id).subscribe({
        //   next: () => {
        //     console.log('User deleted successfully');
        //     // Actualizar la lista de usuarios después de eliminar
        //
        //   },
        //   complete: () => { },
        //   error: (  ) => { }
        // });
      }
    });
  }

    protected readonly students = studentsMockup;
}
