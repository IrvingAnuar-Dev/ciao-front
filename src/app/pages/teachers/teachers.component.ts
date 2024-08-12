import { Component, OnInit } from '@angular/core';
import { NgClass, NgForOf, NgIf } from '@angular/common';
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
import { TeacherService, UserService } from '@services';
import { MatProgressBar } from '@angular/material/progress-bar';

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
    BtnColorDirective,
    MatProgressBar,
    NgIf
  ],
  templateUrl: './teachers.component.html',
  styleUrl: './teachers.component.scss'
})
export class TeachersComponent implements OnInit {
  teachers: Teacher[] = [];
  searchText: string;
  viewTable: boolean = true;

  selectItem: any;
  actions = TableActions;
  loadProcess: boolean = false;

  constructor(
          private dialogService: DialogService,
          private teacherService: TeacherService,
          private userService: UserService,
          public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.teacherService.getAll().subscribe({
      next: (data) => {
        this.teachers = data;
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

    const title: string = action === TableActions.add ? 'Nuevo Maestro':'Editar Maestro ' + this.selectItem.name;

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
          } else { // edit
            const index = this.teachers.findIndex(teacher => teacher.id === result.data.user.id);
            if (index !== -1) {
              this.selectItem.teacher = result.data.teacher;
              this.selectItem.name = result.data.user.name;
              this.teachers[index] = this.selectItem;
            }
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
          action: 'view-users',
          item: this.selectItem
        }
      }
    };

    this.dialogService.open(ViewStudentsComponent, config);
  }

  deleteItem(): void {
    const item = this.selectItem;
    Modal.confirmationDialog(this.dialog, {
      title: '¿Estás seguro?',
      message: 'Esto realizará una acción irreversible.',
    }).afterClosed().subscribe((result: boolean) => {
      if (result) {
        this.loadProcess = true;
        this.userService.delete(item.id).subscribe({
          next: (response) => {
            if (response.status) {
              const index = this.teachers.findIndex(student => student.id === item.id);
              if (index !== -1) {
                this.teachers.splice(index, 1);
              }
            }
          },
          complete: () => {this.loadProcess = false; },
          error: () => { this.loadProcess = false; }
        });
      }
    });
  }

}
