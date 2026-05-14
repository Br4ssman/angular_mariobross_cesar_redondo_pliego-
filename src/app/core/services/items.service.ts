import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { environment } from '../../../environment/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class ItemsService {
  private apiUrl = `${environment.apiUrl}/personajes`; 

  private itemsSubject = new BehaviorSubject<any[]>([]);
  items$ = this.itemsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadItems();
  }

  loadItems() {
    this.http.get<any[]>(this.apiUrl).subscribe(items => {
      this.itemsSubject.next(items);
    });
  }

  add(item: any) {
    this.http.post(this.apiUrl, item).subscribe(() => {
      this.loadItems();
    });
  }

  remove(id: number) {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => {
      this.loadItems();
    });
  }
}