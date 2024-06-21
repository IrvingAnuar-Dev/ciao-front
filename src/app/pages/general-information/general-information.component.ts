import { Component, OnInit } from '@angular/core';
import { MatDialogConfig } from '@angular/material/dialog';
import { Utils } from '../../_core/utils/Utils';
import { DialogService } from '../../_shared/modal/dialog.service';
import { UploadProfileComponent } from './upload-profile/upload-profile.component';
import { LocalStorageService } from '@services';
import { NgIf } from '@angular/common';
import { CsInputDirective } from '../../_core/directives/cs-input.directive';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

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

    console.log( this.userData);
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

  uploadProfile(): void {
    // // const title: string = action === TableActions.add ? 'Nuevo Usuario':'Editar Usuario ' + item.name;
    //
    // const config: MatDialogConfig<any> = {
    //   width: '50%',
    //   disableClose: true,
    //   data: {
    //     title: 'Cargar Foto de Perfil ',
    //     dialogData: {
    //       action: 'upload',
    //       item: ''
    //     }
    //   }
    // };
    //
    // const dialogRef = this.dialogService.open(UploadProfileComponent, config);
    // dialogRef.afterClosed().subscribe(result => {
    //   if (Utils.isObject(result)) {
    //     console.log(result);
    //   }
    // });
  }

}
