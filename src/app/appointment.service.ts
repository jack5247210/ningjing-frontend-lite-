import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface AppointmentReq {
  userId: number;
  appointmentTime: string;
  productId: number;
  oilId?: number | null;
  healthNotes?: string;
}

export interface AppointmentRes {
  appointmentId: number;
  userId: number;
  userName: string;
  appointmentTime: string;
  status: string;
  productName?: string;
  oilId?: number | null;
  oilName?: string;
  healthNotes?: string;
}

export interface SlotStatus {
  value: string;
  label: string;
  available: boolean;
}

@Injectable({ providedIn: 'root' })
export class AppointmentService {
  private apiUrl = `${environment.apiBaseUrl}/api/appointments`;

  constructor(private http: HttpClient) {}

  create(req: AppointmentReq): Observable<AppointmentRes> {
    return this.http.post<AppointmentRes>(this.apiUrl, req);
  }

  getSlots(date: string): Observable<SlotStatus[]> {
    const params = new HttpParams().set('date', date);
    return this.http.get<SlotStatus[]>(`${this.apiUrl}/slots`, { params });
  }

  getByUser(userId: number): Observable<AppointmentRes[]> {
    return this.http.get<AppointmentRes[]>(`${this.apiUrl}/user/${userId}`);
  }

  cancel(appointmentId: number, userId: number): Observable<void> {
    const params = new HttpParams().set('userId', userId.toString());
    return this.http.delete<void>(`${this.apiUrl}/${appointmentId}`, { params });
  }

  getAvailability(start: string, end: string): Observable<Record<string, number>> {
  const params = new HttpParams()
    .set('start', start)
    .set('end', end);
  return this.http.get<Record<string, number>>(`${this.apiUrl}/availability`, { params });
  }
}
