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
import { MatDialogConfig } from '@angular/material/dialog';
import { Utils } from '../../_core/utils/Utils';
import { DialogService } from '../../_shared/modal/dialog.service';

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
  students: any[] = studentsMockup;
  searchText: string;
  viewTable: boolean = true;

  constructor(private dialogService: DialogService) {
  }

  ngOnInit(): void {
  }

  changeView(type: string): void {
    this.viewTable = type === 'table';
  }

  actionUser(action: string, item = undefined): void {
    if (action === TableActions.edit && item === undefined) return;
    const title: string = action === TableActions.add ? 'Nuevo Usuario':'Editar Usuario ' + item.name;

    const config: MatDialogConfig<any> = {
      width: '50%',
      disableClose: true,
      data: {
        title: title,
        dialogData: {
          action: action,
          item: item
        }
      }
    };

    const dialogRef = this.dialogService.open(ActionStudentComponent, config);
    dialogRef.afterClosed().subscribe(result => {
      if (Utils.isObject(result)) {
        if (result.status) {
          // if (action === this.actions.add) {
          //   this.students.push(result.data);
          // } else {
          //   this.tableDynamic.updateItem(result.data);
          // }

        }
      }
    });
  }

}
