import { Component, OnInit } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { LocalStorageService } from '@services';
import { AuthService } from '../../_core/auth/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ CommonModule, MaterialModule, ReactiveFormsModule, RouterLink ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {
  formGroup: FormGroup;
  loadProcess: boolean = false;
  errorMessage: string | null = null;

  constructor(
          private router: Router,
          private authService: AuthService,
          private localStorage: LocalStorageService,
  ) { }

  ngOnInit(): void {
    this.formGroup = new FormGroup({
      email: new FormControl('', [ Validators.required ]), // , Validators.email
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

    this.loadProcess = true; // this.formGroup.value
    this.authService.login(this.formGroup.value).subscribe({
      next: (response) => {
        if (response.status) {
          this.remember(this.formGroup.value);
          this.localStorage.storeToken(response.token);
          this.localStorage.setSessionStorage('user', response.user);
          this.router.navigate([ '/layout' ]);
        } else {
          this.errorMessage = 'Error: Invalid credentials.';
        }
      },
      error: () => {
        this.loadProcess = false;
        this.errorMessage = 'Error: Something went wrong. Please try again.';
      },
      complete: () => { this.loadProcess = false; },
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
