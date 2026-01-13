import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
name:string= 'Joh doe';
title= 'Login Here';
minLength = 3;
loginStatus = signal<string>("Not signed in");

constructor(){
  console.log(this.loginStatus());
}
 signIn(){
  this.loginStatus.set("Signed In");
  alert("Signed In");
  console.log(this.loginStatus());
 }
}
