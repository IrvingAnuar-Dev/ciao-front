import { Component } from '@angular/core';
import { NgClass } from '@angular/common';
import { FilterPipe } from '../../_core/pipes/filter.pipe';
import { FormsModule } from '@angular/forms';
import { Course, COURSES } from './groups.mockup';
import { BtnColorDirective } from '../../_core/directives/btn-color.directive';
import { MatMenu, MatMenuTrigger } from '@angular/material/menu';
import { TableActions } from '../../_shared/table/TableActions';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Utils } from '../../_core/utils/Utils';
import { ViewStudentsComponent } from '../teachers/view-students/view-students.component';
import { Modal } from '../../_core/utils/Modal';
import { DialogService } from '../../_shared/modal/dialog.service';
import { ActionGroupComponent } from './action-group/action-group.component';
import { GroupService } from '@services';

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

  selectItem: any;
  actions = TableActions;

  constructor(
          private dialogService: DialogService,
          private groupService: GroupService,
          public dialog: MatDialog
  ) { }

  ngOnInit(): void {
    // this.groupService.getAll().subscribe({
    //   next: (data) => {
    //     console.log(data);
    //   },
    //   complete: () => { },
    //   error: () => { }
    // });
  }

  setItem(item): void {
    this.selectItem = item;
  }

  changeView(type: string): void {
    this.viewTable = type === 'table';
  }

  actionGroup(action: string): void {
    if (action === TableActions.edit && this.selectItem === undefined) return;
    const title: string = action === TableActions.add ? 'Nuevo Grupo':'Editar Grupo ' + this.selectItem.nombre;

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

    const dialogRef = this.dialogService.open(ActionGroupComponent, config);
    dialogRef.afterClosed().subscribe(result => {
      if (Utils.isObject(result)) {
        if (result.status) {
          if (action === this.actions.add) {
            this.groups.push(result.data);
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

}
