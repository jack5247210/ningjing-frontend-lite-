import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ConsentStatus = 'unset' | 'accepted' | 'declined';

@Injectable({ providedIn: 'root' })
export class ConsentService {
  private readonly STORAGE_KEY = 'ningjing_cookie_consent_v1';
  private statusSubject = new BehaviorSubject<ConsentStatus>(this.loadInitialStatus());
  public status$ = this.statusSubject.asObservable();

  private loadInitialStatus(): ConsentStatus {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved === 'accepted' || saved === 'declined') {
        return saved;
      }
    } catch {}
    return 'unset';
  }

  get status(): ConsentStatus {
    return this.statusSubject.value;
  }

  get hasThirdPartyConsent(): boolean {
    return this.statusSubject.value === 'accepted';
  }

  acceptThirdParty(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, 'accepted');
    } catch {}
    this.statusSubject.next('accepted');
  }

  declineThirdParty(): void {
    try {
      localStorage.setItem(this.STORAGE_KEY, 'declined');
    } catch {}
    this.statusSubject.next('declined');
  }

  reset(): void {
    try {
      localStorage.removeItem(this.STORAGE_KEY);
    } catch {}
    this.statusSubject.next('unset');
  }
}
