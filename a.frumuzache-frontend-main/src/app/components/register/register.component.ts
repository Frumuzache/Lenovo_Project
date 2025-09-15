import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { CommonModule, NgIf } from '@angular/common';
import { Router } from '@angular/router';
import { Password } from 'primeng/password';
import { first } from 'rxjs';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, NgIf, CommonModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})

export class RegisterComponent {

  registerForm! : FormGroup;
  variable: boolean = true;
  submitted: boolean = false;

  constructor (private fb: FormBuilder, private router: Router){}

    onSubmit(): void {
      this.submitted = true
      if (this.registerForm.valid){
        localStorage.setItem('basket', JSON.stringify([]))
        localStorage.setItem('loginToken', 'token');
        this.router.navigate(['home']);
      }
    }

    ngOnInit(): void {

      localStorage.removeItem('loginToken');

      this.registerForm = this.fb.group({
        email: ['', [Validators.required, Validators.email] ], 
        password: ['', [Validators.required, Validators.minLength(6)]],
        firstName: ['', Validators.required],
        lastName: ['', Validators.required],
      });
    }


}
