import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
})
export class AppComponent {
  constructor() {}
  abrirWhatsApp() {
    // Número de teléfono al que se enviará el mensaje por WhatsApp
    const numeroTelefono = '+14705406762';

    // Construye la URL de WhatsApp
    const url = `https://wa.me/${numeroTelefono}`;

    // Abre la URL en una nueva ventana
    window.open(url, '_blank');
  }
}
