///AQUI ESTE SERVICIO SE COMUNICARA CON EL ENDPOINT POST /FORMCONTROLLER/GUARDAR

import { Injectable } from '@angular/core';
import {HttpClient} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FormService {
  private apiUrl = 'http://localhost:8080/FormController/guardar';   //ruta de spring (back)

  constructor(private http: HttpClient) { }

  guardarFormulario(persona: any): Observable<any> {
    return this.http.post(this.apiUrl, persona);
  }
}
