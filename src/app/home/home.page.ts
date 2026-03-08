import { Component, OnInit } from '@angular/core';
import { SafeUrl,DomSanitizer} from '@angular/platform-browser';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone:false
})
export class HomePage implements OnInit {

  user: any= null;
  photoURL: SafeUrl | null = null;
  constructor(
    private afAuth: AngularFireAuth,
    private router: Router,
    private sanitizer: DomSanitizer
  ) { }
  ngOnInit() {
    this.afAuth.authState.subscribe(user => {
      if (user) {
        this.user = {
          email: user.email,
          uid: user.uid,
          nameame: user.displayName,
        };

        if(user.photoURL){
          this.photoURL = this.sanitizer.bypassSecurityTrustUrl(user.photoURL.replace('s96-c','s400-c'));
        }

        console.log(this.user);
      } else {
        this.user = null;
        this.photoURL = null;
        this.router.navigate(['/tabs']);
      }
    });
  }

  logout() {
    this.afAuth.signOut();
    this.router.navigate(['/tabs']);
  }


}
