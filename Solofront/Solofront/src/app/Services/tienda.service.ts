import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { ITienda } from '../interfases/itienda';

@Injectable({
  providedIn: 'root',
})
export class TiendaService {
  private readonly rutaAPI = 'https://localhost:7112/api/Tienda';
  constructor(private http: HttpClient) {}

  todos(): Observable<ITienda[]> {
    var tienda = this.http
      .get<ITienda[]>(this.rutaAPI)
      .pipe(catchError(this.manejoErrores));
    return tienda;
  }
  manejoErrores(error: HttpErrorResponse) {
    const msg = error.error?.message || error.statusText || 'Error de red';
    return throwError(() => {
      new Error(msg);
    });
  }

  guardarTienda(tienda: ITienda): Observable<ITienda> {
    return this.http
      .post<ITienda>(this.rutaAPI, tienda)
      .pipe(catchError(this.manejoErrores));
  }
  actualizarTienda(tienda: ITienda): Observable<ITienda> {
    return this.http
      .put<ITienda>(`${this.rutaAPI}/${tienda.id}`, tienda)
      .pipe(catchError(this.manejoErrores));
  }
  unTienda(id: number): Observable<ITienda> {
    return this.http
      .get<ITienda>(`${this.rutaAPI}/${id}`)
      .pipe(catchError(this.manejoErrores));
  }
  eliminarTienda(id:number): Observable<number>{
    return this.http
      .delete<number>(`${this.rutaAPI}/${id}`)
      .pipe(catchError(this.manejoErrores));
  }
}
