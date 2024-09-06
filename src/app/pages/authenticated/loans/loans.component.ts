import { DatePipe } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { EncriptService } from 'src/app/services/encript.service';
import { FirestoreService } from 'src/app/services/firestore.service';
import { LoanStatus } from 'src/app/enums/loan-status.enum';

@Component({
  selector: 'app-loans',
  templateUrl: './loans.component.html',
  styleUrls: ['./loans.component.scss'],
  providers: [DatePipe]
})
export class LoansComponent implements OnInit ,  OnDestroy{
  loadForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private datePipe: DatePipe,
    private router : Router,
    private encriptService: EncriptService,
    private firestore : FirestoreService,) {}


  ngOnInit() {
    const today = new Date();
    const nextMonth = new Date(today);
    nextMonth.setMonth(today.getMonth() + 1);

    const formattedToday = this.datePipe.transform(today, 'dd/MM/yyyy');
    const formattedNextMonth = this.datePipe.transform(nextMonth, 'dd/MM/yyyy');

    this.loadForm = this.fb.group({
      in: ['', [Validators.required]],
      out: [{ value: '', disabled: true }, Validators.required],
      applicationDate: [{ value: formattedToday, disabled: true }, Validators.required],
      paymentDate: [{ value: formattedNextMonth, disabled: true }, Validators.required],
      confirmed: [LoanStatus.NotConfirmed, Validators.required],
    });
  }

  onInputChange(event: any) {
    const inputValue = event.target.value;
    const cleanedValue = this.removeNonNumericCharacters(inputValue);
    const formattedValue = this.addThousandSeparator(cleanedValue);

    this.loadForm.get('in')?.setValue(formattedValue, { emitEvent: false });

    // Convierte el valor limpiado a un número y calcula el 10% adicional
    const numericValue = parseFloat(cleanedValue);
    const increasedValue = (numericValue * 1.10).toFixed(2); // Redondea a 2 decimales

    // Formatea el valor aumentado y lo establece en el campo 'out'
   // const formattedOutValue = this.addThousandSeparator(increasedValue.replace('.', ''));
    this.loadForm.get('out')?.setValue(increasedValue, { emitEvent: false });
    if ( !this.loadForm.get('in')?.value) {
      this.loadForm.get('out')?.setValue('');
    }
  }

  removeNonNumericCharacters(value: string): string {
    return value.replace(/\D/g, '');
  }

  addThousandSeparator(value: string): string {
    let numericString = value;
    if (isNaN(Number(numericString))) return '';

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

  async requestLoad() {
    // Habilitar los campos deshabilitados para obtener sus valores
    this.loadForm.get('out')?.enable();
    this.loadForm.get('applicationDate')?.enable();
    this.loadForm.get('paymentDate')?.enable();

    // Obtener los valores del formulario
    const formData = this.loadForm.value;

    // Deshabilitar el formulario después de obtener los valores
    this.loadForm.disable();

    // Desencriptar y obtener el objeto 'user' del localStorage
    const user = JSON.parse( this.encriptService.decryptData(localStorage.getItem('user')));


    // Combinar el objeto 'user' con los datos del formulario en un solo objeto
    const data = {
      user,
      date : new Date(),
      ...formData
    };

    this.firestore.addColectionInColection('users', user.userId, 'historialPrestamos', data)
    this.router.navigate(['/authenticated/historialPrestamos'])
    this.loadForm.reset();
  }

  ngOnDestroy() {
    this.loadForm.reset();
  }
}
