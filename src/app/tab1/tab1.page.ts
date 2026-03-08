import { Component } from '@angular/core';
import { Firebase } from '../services/firebase';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {

  email = '';
  password = '';

  constructor(private firebase: Firebase, private router: Router) {}

  login() {
    this.firebase.login(this.email, this.password)
    .then(res=> {
      console.log('login normal',res);
      this.router.navigate(['/home']);
    }).catch(err =>{
      console.log('login error',err);
      alert('correo o contraseña incorrectos');
    })
  }


  loginGoogle() {
    this.firebase.loginWithGoogle()
    .then(res=> {
        console.log('login google',res);
        this.router.navigate(['/home']);
      }).catch(err =>{
        console.log('login error',err);
        alert('error google');
      })
  }


}
