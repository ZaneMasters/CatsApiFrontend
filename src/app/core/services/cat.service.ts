import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CatService {
  private baseUrl = 'http://localhost:8080'; // Adjust based on backend

  constructor(private http: HttpClient) { }

  getBreeds(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/breeds`);
  }

  getBreedById(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/breeds/${id}`);
  }

  searchBreeds(query: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/breeds/search?q=${query}`);
  }

  getBreedImages(breedId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/imagesbybreedid?breed_id=${breedId}`);
  }
}
