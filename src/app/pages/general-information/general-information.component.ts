import { Component, OnInit } from '@angular/core';
import { MatDialogConfig } from '@angular/material/dialog';
import { DialogService } from '../../_shared/modal/dialog.service';
import { LocalStorageService } from '@services';
import { NgIf } from '@angular/common';
import { CsInputDirective } from '../../_core/directives/cs-input.directive';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { UploadProfileComponent } from './upload-profile/upload-profile.component';
import { Utils } from '../../_core/utils/Utils';

@Component({
  selector: 'app-general-information',
  standalone: true,
  imports: [
    NgIf,
    CsInputDirective,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './general-information.component.html',
  styleUrl: './general-information.component.scss'
})
export class GeneralInformationComponent implements OnInit {

  userData: any;
  isAdmin: boolean = false;
  isTeacher: boolean = false;
  isStudent: boolean = false;

  constructor(
          private dialogService: DialogService,
          private localStorageService: LocalStorageService
  ) {}

  ngOnInit(): void {
    this.userData = this.localStorageService.getUserData;

    if (this.userData.role.code === 'admin') {
      this.isAdmin = true;
    }
    if (this.userData.role.code === 'teacher') {
      this.isTeacher = true;
    }
    if (this.userData.role.code === 'student') {
      this.isStudent = true;
    }
  }

  changePassword(): void {
    const dialogConfig = new MatDialogConfig();
    dialogConfig.disableClose = true;
    dialogConfig.autoFocus = true;
    dialogConfig.hasBackdrop = false;
    dialogConfig.width = '30%';
    dialogConfig.panelClass = 'dialog-no-padding';
    dialogConfig.data = {
      icon: 'fa-solid fa-lock',
      title: 'Cambiar Contraseña',
    };

    this.dialogService.open(ChangePasswordComponent, dialogConfig);
  }

  uploadProfile(): void {
    return
    // const title: string = action === TableActions.add ? 'Nuevo Usuario':'Editar Usuario ' + item.name;

    const config: MatDialogConfig<any> = {
      width: '50%',
      disableClose: true,
      data: {
        title: 'Cargar Foto de Perfil ',
        dialogData: {
          action: 'upload',
          item: ''
        }
      }
    };

    const dialogRef = this.dialogService.open(UploadProfileComponent, config);
    dialogRef.afterClosed().subscribe(result => {
      if (Utils.isObject(result)) {
        console.log(result);
      }
    });
  }

}
