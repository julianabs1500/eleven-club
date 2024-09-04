import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { EncriptService } from 'src/app/services/encript.service';
import { FirebaseService } from 'src/app/services/firebase.service';

@Component({
  selector: 'app-singup',
  templateUrl: './singup.component.html',
  styleUrls: ['./singup.component.scss'],
})
export class SingupComponent implements OnInit {
  @ViewChild('fileInput') fileInput: any;
  title = 'Crear cuenta';
  loginForm!: FormGroup;
  hide = true;
  selectedCountry: string = '';

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef,
    private firebaseService: FirebaseService,
    private router: Router,
    private encryptionService : EncriptService
  ) {}

  ngOnInit() {
    this.selectedCountry = this.route.snapshot.paramMap.get('pais') || '';

    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      fullName: ['', Validators.required],
      idNumber: ['', Validators.required],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      workplace: [''],
      recommender: [''],
      password: ['', Validators.required],
      photoURL: ['']
    });
  }

  togglePasswordVisibility() {
    this.hide = !this.hide;
    this.cdr.detectChanges();
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.firebaseService.uploadImage(file).subscribe((url) => {
        this.loginForm.patchValue({ photoURL: url });
      });
    }
  }

  login() {
    const { email, password, ...user } = this.loginForm.value;

    // Registra el usuario en Firebase Authentication primero
    this.firebaseService.registerWithEmail(email, password)
      .then((userCredential) => {
        // Asignar el UID y otros campos necesarios
        user.authId = userCredential.user.uid;
        user.country = this.selectedCountry;
        user.userId = userCredential.user.uid;

        // Guardar el usuario en Firestore usando el UID como ID del documento
        this.firebaseService.saveUserData(user.userId, user)
          .then(() => {
            localStorage.setItem('user', this.encryptionService.encryptData(JSON.stringify(user)));
            this.router.navigate(['/authenticated/home']);
          })
          .catch((error) => {
            console.error('Error adding user to Firestore: ', error);
          });
      })
      .catch((error) => {
        console.error('Error registering user: ', error);
      });
  }

}
