import { Component, OnInit } from '@angular/core';
import { LocalStorageService } from '@services';

@Component({
  selector: 'app-user-data',
  standalone: true,
  templateUrl: './user-data.component.html',
  styleUrls: ['./user-data.component.scss']
})
export class UserDataComponent implements OnInit {

  userData: any;

  constructor(private localStorageService: LocalStorageService) { }

  ngOnInit(): void {
    this.userData = this.localStorageService.getUserData;

    console.log(this.userData);
  }

}
