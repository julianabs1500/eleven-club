import { formatDate } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { EncriptService } from 'src/app/services/encript.service';
import { FirestoreService } from 'src/app/services/firestore.service';

@Component({
  selector: 'app-shipping-pesos-colombianos-history',
  templateUrl: './shipping-pesos-colombianos-history.component.html',
  styleUrls: ['./shipping-pesos-colombianos-history.component.scss'],
})
export class ShippingPesosColombianosHistoryComponent  implements OnInit {




  envios: any;

  constructor(private firestore : FirestoreService, private cdr: ChangeDetectorRef, private encriptService: EncriptService) { }

  ngOnInit() {
    this.getenviosDolaresApesoColombianoes()
  }

  async getenviosDolaresApesoColombianoes() {

   let remitenteId = await this.encriptService.decryptData(localStorage.getItem('userId'));
    this.firestore.getSubcolection('users', remitenteId, 'enviosDolaresApesoColombianoes')
      .subscribe((res: any) => {
        this.envios = res.map((doc: any) => {
          const envioData = { id: doc.payload.doc.id, ...doc.payload.doc.data() };

          // Convertir el timestamp a una fecha y hora formateadas
          const formattedDate = this.formatTimestamp(envioData.applicationDate.value);
          envioData.applicationDateFormatted = formattedDate.date;
          envioData.applicationTimeFormatted = formattedDate.time;

          return envioData;
        }).sort((a: any, b: any) => {
          const dateA = a.applicationDate.value.seconds * 1000 + a.applicationDate.value.nanoseconds / 1000000;
          const dateB = b.applicationDate.value.seconds * 1000 + b.applicationDate.value.nanoseconds / 1000000;
          return dateB - dateA;
        });
        this.cdr.detectChanges();  // Fuerza la detección de cambios
      });
  }

  formatTimestamp(timestamp: any): { date: string, time: string } {
    const date = new Date(timestamp.seconds * 1000);
    return {
      date: formatDate(date, 'dd/MM/yyyy', 'en-US'),
      time: formatDate(date, 'HH:mm:ss', 'en-US')
    };
  }


}
