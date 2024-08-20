import { Component, OnInit } from '@angular/core';
import { DialogService } from '../../_shared/modal/dialog.service';
import { GroupService, LocalStorageService } from '@services';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-groups-student',
  standalone: true,
  imports: [],
  templateUrl: './groups-student.component.html',
  styleUrl: './groups-student.component.scss'
})
export class GroupsStudentComponent implements OnInit {
  groups: any[] = [];
  searchText: string;
  loadProcess: boolean = false;

  constructor(
          private dialogService: DialogService,
          private groupService: GroupService,
          public dialog: MatDialog,
          private localStorageService: LocalStorageService,
  ) { }

  ngOnInit(): void {
    this.viewAdmin();
  }

  private viewAdmin(): void {
    this.loadProcess = true;
    this.groupService.byUser().subscribe({
      next: (data) => {
        if (data.status) {
          this.groups = data.data;

          console.log(this.groups);
        }
      },
      complete: () => { this.loadProcess = false; },
      error: () => { this.loadProcess = false; }
    });
  }

}
