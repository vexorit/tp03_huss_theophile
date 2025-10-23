import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Pollution {
  id?: number;
  city: string;
  level: number;
  date: string;
  description?: string;
}

@Injectable({
  providedIn: 'root',
})
export class PollutionService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}
  mockData: Pollution[] = [
    {
      id: 1,
      city: 'Paris',
      level: 75,
      date: '2024-06-01',
      description: 'Niveau modéré de pollution.',
    },
    {
      id: 2,
      city: 'Lyon',
      level: 120,
      date: '2024-06-02',
      description: 'Niveau élevé de pollution.',
    },
    {
      id: 3,
      city: 'Marseille',
      level: 45,
      date: '2024-06-03',
      description: 'Niveau faible de pollution.',
    },
  ];

  getAll(): Observable<Pollution[]> {
    // On ferait comme ca nos requêtes HTTP si on pouvait...
    // return this.http.get<Pollution[]>(this.apiUrl);
    return new Observable<Pollution[]>((observer) => {
      observer.next(this.mockData);
      observer.complete();
    });
  }

  getById(id: number): Observable<Pollution> {
    // return this.http.get<Pollution>(`${this.apiUrl}/${id}`);
    return new Observable<Pollution>((observer) => {
      const pollution = this.mockData.find((p) => p.id === id);
      if (pollution) {
        observer.next(pollution);
      } else {
        observer.error(new Error('Pollution not found'));
      }
      observer.complete();
    });
  }

  create(pollution: Pollution): Observable<Pollution> {
    // return this.http.post<Pollution>(this.apiUrl, pollution);
    return new Observable<Pollution>((observer) => {
      pollution.id = this.mockData.length + 1;
      this.mockData.push(pollution);
      observer.next(pollution);
      observer.complete();
    });
  }

  update(id: number, pollution: Pollution): Observable<Pollution> {
    return new Observable<Pollution>((observer) => {
      const index = this.mockData.findIndex((p) => p.id === id);
      if (index !== -1) {
        this.mockData[index] = pollution;
        observer.next(pollution);
      } else {
        observer.error(new Error('Pollution not found'));
      }
      observer.complete();
    });
  }

  delete(id: number): Observable<void> {
    return new Observable<void>((observer) => {
      const index = this.mockData.findIndex((p) => p.id === id);
      if (index !== -1) {
        this.mockData.splice(index, 1);
        observer.next();
      } else {
        observer.error(new Error('Pollution not found'));
      }
      observer.complete();
    });
  }
}
