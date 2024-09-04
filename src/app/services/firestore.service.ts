import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/compat/firestore';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FirestoreService {

  constructor(private firestore: AngularFirestore,) { }

    // Método para obtener todos los documentos de una colección
    getCollection<T>(path: string): Observable<any> {
      return this.firestore.collection<T>(path).valueChanges();
    }

    //agregar una subcoleccion dentro de una coleccion, enviosbolivares dentro de un usuario ejemplo
    addColectionInColection(colection1:string, userId:any, nameColectioNew:string, data : any){
      this.firestore.collection(colection1).doc(userId).collection(nameColectioNew).add({
        // Aquí agregas los datos del formulario a la colección de cada usuario
        ...data,
        timestamp: new Date()
      }).then(() => {
      }).catch(error => {
        console.error(`Error al guardar datos para el usuario `, error);
      });
    }

    getSubcolection(colection1:string, userId:any, nameSubCollection:string){
      return this.firestore.collection(`${colection1}/${userId}/${nameSubCollection}`).snapshotChanges()
    }
}
