import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../material.module';
import { RouterLink, RouterOutlet } from '@angular/router';
import { map, Observable, shareReplay, Subject } from 'rxjs';
import { BreakpointObserver, Breakpoints, BreakpointState } from '@angular/cdk/layout';
import { AccordionMenuComponent, MenuItem } from '../_shared/accordion-menu/accordion-menu.component';
import { Menu } from './menu';
import { ThemeToggleComponent } from '../_shared/toggle-theme/theme-toggle.component';
import { LocalStorageService, LogoutService } from '@services';
import { UserDataComponent } from './user-data/user-data.component';
import { PdfViewerComponent } from '../_view/pdf-viewer/pdf-viewer.component';
import { DialogService } from '../_shared/modal/dialog.service';
import { MatDialogConfig } from '@angular/material/dialog';

@Component({
  selector: 'app-dashboard',
  standalone: true,
    imports: [ CommonModule, MaterialModule, RouterLink, RouterOutlet, AccordionMenuComponent, ThemeToggleComponent, UserDataComponent ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit, OnDestroy {
  @ViewChild('drawer', { static: true }) sidenav: any;

  menuItems: MenuItem[] = [];

  isSidenavOpened: boolean = false;

  destroy: Subject<void> = new Subject();
  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
  .pipe(map((result: BreakpointState) => result.matches), shareReplay());

  constructor(
          public breakpointObserver: BreakpointObserver,
          public logoutService: LogoutService,
          public dialogService: DialogService,
          private localStorageService: LocalStorageService
  ) { }

  ngOnInit(): void {
    const userData = this.localStorageService.getUserData;

    if (userData.role.code === 'admin') {
      const labelTeacher = [ 'layout', 'users', 'teachers',
        'diploma', 'payment_students',
        'payment_teacher', 'document_registration', 'application_enrollment'
      ];
      this.menuItems = Menu.filter(val => labelTeacher.includes(val.code));
      return;
    }
    if (userData.role.code === 'teacher') {
      const labelTeacher = [ 'groups_teacher', 'diploma', 'payment_teacher' ];
      this.menuItems = Menu.filter(val => labelTeacher.includes(val.code));
      return;
    }
    if (userData.role.code === 'student') {
      const labelStudents = [ 'payment_students', 'document_registration', 'application_enrollment' ];
      this.menuItems = Menu.filter(val => labelStudents.includes(val.code));
      return;
    }
  }

  toggleSidenav(): any {
    this.isSidenavOpened = !this.isSidenavOpened;
    if (this.isSidenavOpened) {
      return this.sidenav.open();
    }
    return this.sidenav.close();
  }

  flipSidenav(): void {
    if (this.isSidenavOpened) {
      this.toggleSidenav();
    }
  }

  showTestViewerPDF(): void {
    let dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = false;
    dialogConfig.autoFocus = true;
    dialogConfig.width = '90%';
    this.dialogService.open(PdfViewerComponent, dialogConfig);
  }

  ngOnDestroy(): void {
    this.destroy.next();
  }

}
