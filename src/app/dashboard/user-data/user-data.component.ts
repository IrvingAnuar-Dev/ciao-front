import { Component, OnInit } from '@angular/core';
import { LocalStorageService } from '@services';
import { environment } from '@environment';
import { NgIf, SlicePipe } from '@angular/common';

@Component({
    selector: 'app-user-data',
    standalone: true,
    templateUrl: './user-data.component.html',
    imports: [
        SlicePipe,
        NgIf
    ],
    styleUrls: [ './user-data.component.scss' ]
})
export class UserDataComponent implements OnInit {

  userData: any;
  profileUrl: string | ArrayBuffer | any;
  constructor(private localStorageService: LocalStorageService) { }

  ngOnInit(): void {
    this.userData = this.localStorageService.getUserData;
    this.profileUrl = environment.apiUrl + '/api/users/getProfilePicture/' + this.userData.id;
  }

}
