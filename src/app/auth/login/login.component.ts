import { Component, OnInit } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../_core/auth/auth.service';
import { LocalStorageService } from '@services';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ CommonModule, MaterialModule, ReactiveFormsModule, RouterLink ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {
  formGroup: FormGroup;

  constructor(
          private router: Router,
          private authService: AuthService,
          private localStorage: LocalStorageService,
  ) { }

  ngOnInit(): void {
    this.formGroup = new FormGroup({
      email: new FormControl('', [ Validators.required, Validators.email ]),
      password: new FormControl('', [ Validators.required ]),
      remember: new FormControl(false),
    });

    if (localStorage.getItem('email') !== null) {
      this.formGroup.get('email').setValue(localStorage.getItem('email'));
      this.formGroup.get('password').setValue(localStorage.getItem('password'));
      this.formGroup.get('remember').setValue(true);
    }
  }

  onSubmit(): void {
    if (this.formGroup.invalid) {
      return;
    }

    this.authService.login(this.formGroup.value).subscribe({
      next: (response) => {
        if (response.status && response.token !== null) {
          this.remember(this.formGroup.value);
          this.localStorage.storeToken(response.token);
          this.localStorage.setSessionStorage('user', response.user);
          this.router.navigate([ '/layout' ]);
        }
      },
      error: () => { }
    });
  }

  remember(credentials): void {
    if (credentials.remember) {
      localStorage.setItem('email', credentials.email);
      localStorage.setItem('password', credentials.password);
      return;
    }

    sessionStorage.setItem('email', credentials.email);
    sessionStorage.setItem('password', credentials.password);
  }

}
