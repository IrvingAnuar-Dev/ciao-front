import { Component } from '@angular/core';
import { MatDialogConfig } from '@angular/material/dialog';
import { Utils } from '../../_core/utils/Utils';
import { DialogService } from '../../_shared/modal/dialog.service';
import { UploadProfileComponent } from './upload-profile/upload-profile.component';

@Component({
  selector: 'app-general-information',
  standalone: true,
  imports: [],
  templateUrl: './general-information.component.html',
  styleUrl: './general-information.component.scss'
})
export class GeneralInformationComponent {

  constructor(private dialogService: DialogService) {}

  uploadProfile(): void {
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
