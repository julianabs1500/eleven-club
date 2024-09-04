import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FirestoreService } from 'src/app/services/firestore.service';

@Component({
  selector: 'app-valordivisas',
  templateUrl: './valordivisas.component.html',
  styleUrls: ['./valordivisas.component.scss'],
})
export class ValordivisasComponent  implements OnInit {

  constructor(    private firestore : FirestoreService,
    private cdr: ChangeDetectorRef) { }
    exchangeRate:number = 0

  ngOnInit() {
    this.getExchangeRate()
  }

  getExchangeRate() {
    this.firestore.getCollection('tasaCambio').subscribe((res: any[]) => {
      const doc = res.find(item => item['bolivar'] !== undefined);
      if (doc) {
        this.exchangeRate = doc['bolivar'];
        this.cdr.detectChanges();  // Forzar la detección de cambios
      }
    });
  }

}
