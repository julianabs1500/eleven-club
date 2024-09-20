import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js';
import { environment } from 'src/environments/environment.prod';
// Asegúrate de que la ruta sea correcta

@Injectable({
  providedIn: 'root'
})
export class EncriptService {

  private secretKey = environment.SECRET_KEY; // Usa la clave secreta del archivo de entorno

  constructor() { }

  encryptData(data: string): string {
    return CryptoJS.AES.encrypt(data, this.secretKey).toString();
  }

  decryptData(encryptedData: any): string {
    const bytes = CryptoJS.AES.decrypt(encryptedData, this.secretKey);
    return bytes.toString(CryptoJS.enc.Utf8);
  }
}
