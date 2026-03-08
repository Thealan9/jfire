import { Injectable } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import firebase from 'firebase/compat/app';

@Injectable({
  providedIn: 'root',
})
export class Firebase {
  constructor(private afAuth: AngularFireAuth){}

  login(email: string, password: string) {
    return this.afAuth.signInWithEmailAndPassword(email, password);
  }

  loginWithGoogle() {
    const provider = new firebase.auth.GoogleAuthProvider();
    return this.afAuth.signInWithPopup(provider);
  }

  logout() {
    return this.afAuth.signOut();
  }





  // register(email: string, password: string) {
  //   return this.afAuth.createUserWithEmailAndPassword(email, password);
  // }


}
