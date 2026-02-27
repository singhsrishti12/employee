import { Injectable } from '@angular/core';
import { environment } from '../environment';
import { HttpClient } from '@angular/common/http';
import { ICreateEmployee, IEmployee } from './employee.model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {

  private apiUrl = `${environment.baseUrl}/Employee`;

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<IEmployee[]>(this.apiUrl);
  }

  getById(id: number) {
    return this.http.get<IEmployee>(`${this.apiUrl}/${id}`);
  }

  create(dto: ICreateEmployee) {
    return this.http.post<IEmployee>(this.apiUrl, dto);
  }
}