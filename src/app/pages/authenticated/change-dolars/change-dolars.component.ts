import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EncriptService } from 'src/app/services/encript.service';
import { FirestoreService } from 'src/app/services/firestore.service';

@Component({
  selector: 'app-change-dolars',
  templateUrl: './change-dolars.component.html',
  styleUrls: ['./change-dolars.component.scss'],
})
export class ChangeDolarsComponent implements OnInit,  OnDestroy  {
  sendForm!: FormGroup;
  banks: any;
  stepOne:boolean = true

  constructor(private fb: FormBuilder,
    private firestore : FirestoreService,
    private cdr: ChangeDetectorRef,
    private router : Router,
    private encriptService: EncriptService
  ) {}



  ngOnInit() {
    this.sendForm = this.fb.group({
      in: ['', [Validators.required]],
      out: [{ value: '', disabled: true }, Validators.required],
      destinationBank: ['', Validators.required],
      accountType: ['', Validators.required],
      accountNumber: ['', Validators.required],
      accountHolderName: ['', Validators.required],
      identificationNumber: ['', Validators.required],
      phoneNumber: ['', Validators.required],
      applicationDate :  [{ value: new Date()}, Validators.required],
      confirmed : [false , Validators.required],
    });

    this.getBancos()
    // Observa los cambios en el campo 'in'
    this.sendForm.get('in')?.valueChanges.subscribe(value => {
      if (value) {
        const numericValue = this.removeNonNumericCharacters(value.toString());
        const formattedValue = this.addThousandSeparator(numericValue);

        // Actualiza el campo 'in' con el valor formateado
        this.sendForm.get('in')?.setValue(formattedValue, { emitEvent: false });

        // Calcula y formatea el valor en bolívares
        const numericValueForCalculation = parseFloat(numericValue);
        this.calculateOut(numericValueForCalculation);
        if (value < 4) {
          this.sendForm.get('out')?.setValue('');
        }
      } else {
        this.sendForm.get('out')?.setValue('');
      }
    });
  }



  onInputChange(event: any) {
    const inputValue = event.target.value;
    const cleanedValue = this.removeNonNumericCharacters(inputValue);
    const formattedValue = this.addThousandSeparator(cleanedValue);

    this.sendForm.get('in')?.setValue(formattedValue, { emitEvent: false });
  }

  removeNonNumericCharacters(value: string): string {
    return value.replace(/\D/g, ''); // Elimina todos los caracteres no numéricos
  }

  getBancos(){
    this.firestore.getCollection('bancos').subscribe((res: any) => {
      this.banks = res.sort((a: any, b: any) => {
        return a.name.localeCompare(b.name);
      });
      this.cdr.detectChanges();  // Fuerza la detección de cambios
    });
  }

  addThousandSeparator(value: string): string {
    let numericString = value;
    if (isNaN(Number(numericString))) return '';

    // Se divide la cadena en grupos de 3 dígitos y luego se unen con puntos
    const parts = [];
    while (numericString.length > 3) {
      parts.unshift(numericString.slice(-3));
      numericString = numericString.slice(0, -3);
    }
    if (numericString) {
      parts.unshift(numericString);
    }

    return parts.join('.');
  }

  calculateOut(dollarValue: number) {
    if (!isNaN(dollarValue)) {
      const formattedBolivarValue = this.addThousandSeparator( (dollarValue - 3 ).toFixed(0).replace('.', '')); // Formatea con separadores de miles
      this.sendForm.patchValue({ out: formattedBolivarValue }, { emitEvent: false });
      //this.cdr.detectChanges()
    } else {
      this.sendForm.patchValue({ out: '' });
    }
  }

  continue(){
    this.stepOne = !this.stepOne
    this.cdr.detectChanges()
  }
  async onSubmit() {
    this.sendForm.get('out')?.enable();
    let remitente =  JSON.parse( this.encriptService.decryptData(localStorage.getItem('user')))

    // Habilitar temporalmente el campo 'out'
      const formData = this.sendForm.value;
      const data = {
        remitente,
      date : new Date(),
      ...formData
    };
     await this.firestore.addColectionInColection('users', remitente.userId , 'enviosDolares', data)
    this.router.navigate(['/authenticated/historialEnvioDolares'])
    if (this.sendForm.valid) {
    } else {
      console.log('Formulario inválido');
    }

    // Vuelve a deshabilitar el campo 'out' si es necesario
    this.sendForm.get('exchangeRate')?.disable();
    this.sendForm.get('out')?.disable();
  }

  ngOnDestroy() {
    this.sendForm.reset();
    this.stepOne = true;
    this.cdr.detectChanges()
  }

}
