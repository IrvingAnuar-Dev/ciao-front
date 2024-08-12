import { Component, OnInit } from '@angular/core';
import { BtnColorDirective } from '../../_core/directives/btn-color.directive';
import { FilterPipe } from '../../_core/pipes/filter.pipe';
import { FormsModule } from '@angular/forms';
import { MatAnchor } from '@angular/material/button';
import { MatMenu, MatMenuTrigger } from '@angular/material/menu';
import { MatProgressBar } from '@angular/material/progress-bar';
import { NgClass, NgIf } from '@angular/common';
import { TableActions } from '../../_shared/table/TableActions';
import { DialogService } from '../../_shared/modal/dialog.service';
import { GroupService, LocalStorageService } from '@services';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ModuleComponent } from '../groups/module/module.component';
import { StudentTeacherComponent } from '../groups/student-teacher/student-teacher.component';

@Component({
  selector: 'app-groups-teacher',
  standalone: true,
    imports: [
        BtnColorDirective,
        FilterPipe,
        FormsModule,
        MatAnchor,
        MatMenu,
        MatProgressBar,
        NgIf,
        NgClass,
        MatMenuTrigger
    ],
  templateUrl: './groups-teacher.component.html',
  styleUrl: './groups-teacher.component.scss'
})
export class GroupsTeacherComponent implements OnInit{
    groups: any[] = [];
    searchText: string;
    viewTable: boolean = true;

    selectItem: any;
    actions = TableActions;
    loadProcess: boolean = false;
    isAdmin: boolean = false;
    userData: any;

    constructor(
            private dialogService: DialogService,
            private groupService: GroupService,
            public dialog: MatDialog,
            private localStorageService: LocalStorageService,
    ) { }

    ngOnInit(): void {
        this.userData = this.localStorageService.getUserData;

        this.isAdmin = this.userData.role.code === 'admin';

        if (this.isAdmin || this.userData.role.code === 'teacher') {
            this.viewAdmin();
            return;
        }
    }

    private viewAdmin(): void {
        this.loadProcess = true;
        this.groupService.byUser().subscribe({
            next: (data) => {
                if (data.status){
                    this.groups = data.data;
                }
            },
            complete: () => {   this.loadProcess = false; },
            error: () => {   this.loadProcess = false; }
        });
    }

    actionModule(): void {
        const item = this.selectItem;
        if (item === undefined) {
            return;
        }

        const config: MatDialogConfig<any> = {
            width: '50%',
            disableClose: true,
            data: {
                title: 'Modulos del Grupo: ' + this.selectItem.name,
                dialogData: {
                    action: 'view',
                    item: this.selectItem
                }
            }
        };

        this.dialogService.open(ModuleComponent, config);
    }

    viewUsers(type): void {
        const message = type === 'student' ? 'Estudiantes':'Maestros';
        const config: MatDialogConfig<any> = {
            width: '50%',
            disableClose: true,
            data: {
                title: 'Ver ' + message,
                dialogData: {
                    action: type,
                    item: this.selectItem
                }
            }
        };

        this.dialogService.open(StudentTeacherComponent, config);
    }


    setItem(item): void {
        this.selectItem = item;
    }

    changeView(type: string): void {
        this.viewTable = type === 'table';
    }

}
