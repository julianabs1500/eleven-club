import { formatDate } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { EncriptService } from 'src/app/services/encript.service';
import { FirestoreService } from 'src/app/services/firestore.service';
import { LoanStatus } from 'src/app/enums/loan-status.enum'; // Importa el enum

@Component({
  selector: 'app-loans-history',
  templateUrl: './loans-history.component.html',
  styleUrls: ['./loans-history.component.scss'],
})
export class LoansHistoryComponent implements OnInit {
  prestamos: any[] = [];
  LoanStatus = LoanStatus; // Exponer el enum en el template

  constructor(
    private firestore: FirestoreService,
    private cdr: ChangeDetectorRef,
    private encriptService: EncriptService
  ) {}

  ngOnInit() {
    this.getPrestamos();
  }

  async getPrestamos() {
    const remitenteId = await this.encriptService.decryptData(localStorage.getItem('userId'));

    this.firestore.getSubcolection('users', remitenteId, 'historialPrestamos')
      .subscribe((res: any) => {
        this.prestamos = res.map((doc: any) => {
          const data = doc.payload.doc.data();

          // Convertir el timestamp a una fecha y hora formateadas
          const formattedDate = this.formatTimestamp(data.date);

          return {
            id: doc.payload.doc.id,
            ...data,
            date: formattedDate.date,
            time: formattedDate.time,
            confirmed: data.confirmed || LoanStatus.NotConfirmed // Asegúrate de que el estado sea parte del enum
          };
        }).sort((a: any, b: any) => {
          // Ordenar por la fecha de más reciente a más antiguo
          const dateA = new Date(a.date).getTime();
          const dateB = new Date(b.date).getTime();
          return dateB - dateA;
        });
        // Fuerza la detección de cambios
        this.cdr.detectChanges();
      });
  }

  formatTimestamp(timestamp: any): { date: string, time: string } {
    if (!timestamp || !timestamp.seconds) return { date: '', time: '' };

    const date = new Date(timestamp.seconds * 1000 + timestamp.nanoseconds / 1000000);
    return {
      date: formatDate(date, 'dd/MM/yyyy', 'en-US'),
      time: formatDate(date, 'HH:mm:ss', 'en-US')
    };
  }
}
