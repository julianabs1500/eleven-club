import { ChangeDetectorRef, Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EncriptService } from 'src/app/services/encript.service';
import { FirestoreService } from 'src/app/services/firestore.service';

@Component({
  selector: 'app-change-dolars-pesos-colombianos',
  templateUrl: './change-dolars-pesos-colombianos.component.html',
  styleUrls: ['./change-dolars-pesos-colombianos.component.scss'],
})
export class ChangeDolarsPesosColombianosComponent  implements OnInit {


  sendForm!: FormGroup;
  exchangeRate: number = 0; // Tasa de cambio fija
  banks: any;
  stepOne:boolean = true

  constructor(private fb: FormBuilder,
    private firestore : FirestoreService,
    private cdr: ChangeDetectorRef,
    private router : Router,
    private encriptService: EncriptService
  ) {}



  ngOnInit() {
    this.getExchangeRate()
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
      exchangeRate: [{value: this.exchangeRate,  disabled: true}, Validators.required]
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

// Luego en getExchangeRate
getExchangeRate() {
  this.firestore.getCollection('tasaCambio').subscribe((res: any[]) => {
    const doc = res.find(item => item['pesoColombiano'] !== undefined);
    if (doc) {
      this.exchangeRate = doc['pesoColombiano'];
      this.cdr.detectChanges();  // Forzar la detección de cambios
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
    this.firestore.getCollection('bancosColombia').subscribe((res: any) => {
      this.banks = res.sort((a: any, b: any) => {
        return a.name.localeCompare(b.name);
      });
      this.cdr.detectChanges();  // Fuerza la detección de cambios
    });
  }

  addThousandSeparator(value: string): string {
    let [integerPart, decimalPart] = value.split(',');

    if (!integerPart) {
      return '';
    }

    integerPart = integerPart.replace(/\D/g, ''); // Elimina cualquier carácter no numérico en la parte entera
    if (isNaN(Number(integerPart))) {
      return '';
    }

    // Aplica separadores de miles
    const parts = [];
    while (integerPart.length > 3) {
      parts.unshift(integerPart.slice(-3));
      integerPart = integerPart.slice(0, -3);
    }
    if (integerPart) {
      parts.unshift(integerPart);
    }

    let formattedValue = parts.join('.');

    // Si existe una parte decimal, agrégala de nuevo
    if (decimalPart !== undefined) {
      formattedValue += ',' + decimalPart;
    }

    return formattedValue;
  }


  calculateOut(dollarValue: number) {
    if (!isNaN(dollarValue)) {
      const pesoColombianoValue = (dollarValue - 3) * this.exchangeRate;
      const formattedpesoColombianoValue = this.addThousandSeparator(pesoColombianoValue.toFixed(2).replace('.', ','));
      this.sendForm.patchValue({ out: formattedpesoColombianoValue }, { emitEvent: false });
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
    this.sendForm.get('exchangeRate')?.enable();
    this.sendForm.get('exchangeRate')?.setValue(this.exchangeRate);
    let remitente =  JSON.parse( this.encriptService.decryptData(localStorage.getItem('user')))

    // Habilitar temporalmente el campo 'out'
      const formData = this.sendForm.value;
      const data = {
        remitente,
      date : new Date(),
      ...formData
    };
     await this.firestore.addColectionInColection('users', remitente.userId , 'enviosDolaresApesoColombianoes', data)
    this.router.navigate(['/authenticated/historialEnvioPesosColombianos'])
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
