import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Product } from '../../../shared/models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private urlApi = 'https://65a4de3252f07a8b4a3dd416.mockapi.io/api/products'
  constructor(private http: HttpClient) { }

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.urlApi)
  }
}
