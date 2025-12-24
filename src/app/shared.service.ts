import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Ticket } from './models/ticket';
import { GetTicket } from './models/GetTicket';
 
import { BASE_URLs } from './environments/BaseUrl';
import { API_ENDPOINTS } from './Utils/endpoints';



@Injectable({
  providedIn: 'root'
})
export class SharedService {

  constructor(private readonly http: HttpClient) { }

  public AddTicket(Title:string,Name:string,Email:string,Description:string): Observable<Ticket>{
return this.http.post<Ticket>(BASE_URLs.apiBaseUrl + API_ENDPOINTS.CREATE_TICKET,{Title,Name,Email,Description});
  }


  public GetTicket(): Observable<GetTicket[]>{
    return this.http.get<GetTicket[]>(BASE_URLs.apiBaseUrl + API_ENDPOINTS.GET_TICKET)
  }
}
