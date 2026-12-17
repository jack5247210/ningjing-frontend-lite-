import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface AppointmentReq {
  userId?: number;
  appointmentTime: string;
  productId: number;
  oilId?: number | null;
  contactPhone?: string;
  isFirstVisit?: boolean;
  pressurePreference?: string;
  aromaPreference?: string;
  healthNotes?: string;
  healthConsentAccepted?: boolean;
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
  contactPhone?: string;
  isFirstVisit?: boolean;
  pressurePreference?: string;
  aromaPreference?: string;
  healthNotes?: string;
}

export interface TimeSlotAvailability {
  value: string;
  label: string;
  available: boolean;
  reason: string;
}

@Injectable({ providedIn: 'root' })
export class AppointmentService {
  private apiUrl = `${environment.apiBaseUrl}/api/appointments`;
  private holidaysUrl = `${environment.apiBaseUrl}/api/holidays`;

  constructor(private http: HttpClient) {}

  create(req: AppointmentReq): Observable<AppointmentRes> {
    return this.http.post<AppointmentRes>(this.apiUrl, req);
  }

  getMyAppointments(): Observable<AppointmentRes[]> {
    return this.http.get<AppointmentRes[]>(`${this.apiUrl}/me`);
  }

  getByUser(userId: number): Observable<AppointmentRes[]> {
    return this.http.get<AppointmentRes[]>(`${this.apiUrl}/user/${userId}`);
  }

  cancel(appointmentId: number, _userId?: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${appointmentId}`);
  }

  getAvailability(start: string, end: string): Observable<Record<string, number>> {
    const params = new HttpParams().set('start', start).set('end', end);
    return this.http.get<Record<string, number>>(`${this.apiUrl}/availability`, { params });
  }

  getSlots(date: string): Observable<TimeSlotAvailability[]> {
    const params = new HttpParams().set('date', date);
    return this.http.get<TimeSlotAvailability[]>(`${this.apiUrl}/slots`, { params });
  }

  getHolidays(): Observable<any[]> {
    return this.http.get<any[]>(this.holidaysUrl);
  }
}
