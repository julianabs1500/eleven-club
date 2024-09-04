import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FirebaseService } from 'src/app/services/firebase.service';
import { Router } from '@angular/router';
import { EncriptService } from 'src/app/services/encript.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  hide = true;
  title = 'Inicia sesión';

  constructor(
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
    private firebaseService: FirebaseService,
    private router: Router,
    private encryptionService : EncriptService
  ) {}

  ngOnInit() {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.email]], // Usar email como username
      password: ['', Validators.required]
    });
  }

  togglePasswordVisibility() {
    this.hide = !this.hide;
    this.cdr.detectChanges();
  }

  login() {
    const email = this.loginForm.get('username')?.value;
    const password = this.loginForm.get('password')?.value;

    this.firebaseService.loginWithEmail(email, password)
      .then((userCredential) => {
        const uid = userCredential.user?.uid;
        if (uid) {
          this.firebaseService.getUserData(uid).subscribe(
            (userData: any) => {
              if (userData) {
                const userId = userData.userId; // Extraer el userId del documento
                localStorage.setItem('user', this.encryptionService.encryptData(JSON.stringify(userData)));
                localStorage.setItem('userId', this.encryptionService.encryptData(userId));
                this.router.navigate(['/authenticated/home']);
              } else {
                console.error('El documento del usuario no existe o no tiene datos.');
              }
            },
            (error) => {
              console.error('Error al obtener los datos del usuario:', error);
            }
          );
        } else {
          console.error('No se pudo obtener el UID del usuario.');
        }
      })
      .catch((error) => {
        console.error('Error en el inicio de sesión:', error);
      });
  }
}
