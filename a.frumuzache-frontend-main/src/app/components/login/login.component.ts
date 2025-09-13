import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { Password } from 'primeng/password';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, NgIf, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  
  loginForm! : FormGroup;
  variable: boolean = true;
  submitted: boolean = false;

  constructor (private fb: FormBuilder, private router: Router){}

    onSubmit(): void {
      this.submitted = true
      if (this.loginForm.valid){
        localStorage.setItem('basket', JSON.stringify([]))
        localStorage.setItem('loginToken', 'token');
        this.router.navigate(['home']);
      }
    }

    ngOnInit(): void {

      localStorage.removeItem('loginToken');

      this.loginForm = this.fb.group({
        email: ['', [Validators.required, Validators.email] ], 
        password: ['', [Validators.required, Validators.minLength(6)]]
      });
    }
}
