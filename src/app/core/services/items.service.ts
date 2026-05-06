import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../environment/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class ItemsService {
  // La URL base viene de tu environment.prod.ts
  private apiUrl = `${environment.apiUrl}/personajes`; 

  private itemsSubject = new BehaviorSubject<any[]>([]);
  items$ = this.itemsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadItems(); // Carga los datos al iniciar
  }

  loadItems() {
    this.http.get<any[]>(this.apiUrl).subscribe(items => {
      this.itemsSubject.next(items);
    });
  }

  add(item: any) {
    // Post al backend de Laravel
    this.http.post(this.apiUrl, item).subscribe(() => {
      this.loadItems(); // Recargamos la lista desde la BD
    });
  }

  remove(id: number) {
    // Delete en el backend usando el ID de la base de datos
    this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => {
      this.loadItems();
    });
  }
}