import { Component, OnInit } from '@angular/core';
import { studentsMockup } from './students.mockup';
import { MatTooltip } from '@angular/material/tooltip';
import { NgClass } from '@angular/common';
import { FilterPipe } from '../../_core/pipes/filter.pipe';
import { FormsModule } from '@angular/forms';
import { BtnColorDirective } from '../../_core/directives/btn-color.directive';
import { MatMenu, MatMenuTrigger } from '@angular/material/menu';
import { ActionStudentComponent } from './action-student/action-student.component';
import { TableActions } from '../../_shared/table/TableActions';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Utils } from '../../_core/utils/Utils';
import { DialogService } from '../../_shared/modal/dialog.service';
import { Modal } from '../../_core/utils/Modal';
import { UserService } from '@services';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [
    MatTooltip,
    NgClass,
    FilterPipe,
    FormsModule,
    BtnColorDirective,
    MatMenu,
    MatMenuTrigger
  ],
  templateUrl: './students.component.html',
  styleUrl: './students.component.scss'
})
export class StudentsComponent implements OnInit {
  students: any[] = [];
  selectItem: any;

  searchText: string;
  viewTable: boolean = true;
  actions = TableActions;

  constructor(
          private dialogService: DialogService,
          private userService: UserService,
          public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.userService.getAll().subscribe({
      next: (data) => {
        this.students = data;
        console.log(data);
      },
      complete: () => { },
      error: () => { }
    });
  }

  changeView(type: string): void {
    this.viewTable = type === 'table';
  }

  setItem(item): void {
    this.selectItem = item;
  }

  actionUser(action: string): void {
    if (action === TableActions.edit && this.selectItem === undefined) return;
    const title: string = action === TableActions.add ? 'Nuevo Usuario':'Editar Usuario ' + this.selectItem.name;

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

    const dialogRef = this.dialogService.open(ActionStudentComponent, config);
    dialogRef.afterClosed().subscribe(result => {
      if (Utils.isObject(result)) {
        if (result.status) {
          if (action === this.actions.add) {
            this.students.push(result.data);
          } else {

          }
        }
      }
    });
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

}
