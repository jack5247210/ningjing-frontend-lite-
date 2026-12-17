import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AppointmentService, AppointmentRes, TimeSlotAvailability } from '../appointment.service';
import { Product, ProductService } from '../store/product.service';
import { OilService, EssentialOil } from '../oil.service';
import { MemberSidebarComponent } from '../member-sidebar/member-sidebar.component';
import { DialogService } from '../dialog.service';
import { BRAND_INFO } from '../constants/brand-info';

const PENDING_BOOKING_KEY = 'ningjing_pending_booking';

@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, MemberSidebarComponent],
  templateUrl: './reservation.component.html',
  styleUrls: ['./reservation.component.scss']
})
export class ReservationComponent implements OnInit {
  readonly brand = BRAND_INFO;
  isLoggedIn = false;
  userId = 0;

  currentYear = 0;
  currentMonth = 0;
  daysInMonth: Date[] = [];
  availabilityMap: Map<string, number> = new Map();
  holidays: Map<string, string> = new Map();

  selectedDate = '';
  loading = false;
  loadingSlots = false;
  error = '';

  products: Product[] = [];
  selectedProductId = 0;
  selectedTime = '';
  slots: TimeSlotAvailability[] = [
    { value: '09:00', label: '上午 09:00 – 11:00', available: true, reason: '請先選擇日期' },
    { value: '14:00', label: '下午 14:00 – 16:00', available: true, reason: '請先選擇日期' },
    { value: '16:00', label: '下午 16:00 – 18:00', available: true, reason: '請先選擇日期' },
    { value: '18:30', label: '晚間 18:30 – 20:30', available: true, reason: '請先選擇日期' }
  ];

  oils: EssentialOil[] = [];
  selectedOilId: number | null = null;

  // Pre-session comfort questionnaire
  contactPhone = '';
  isFirstVisit = true;
  pressurePreference = '現場討論調整';
  aromaPreference = '現場直覺選香／盲抽';
  healthNotes = '';
  healthConsentAccepted = false;
  policyAccepted = false;

  readonly pressureOptions = ['輕柔舒緩', '適中平衡', '深層釋放', '現場討論調整'];
  readonly aromaOptions = ['現場直覺選香／盲抽', '花香柔和', '木質沉靜', '柑橘清新', '草本舒爽'];

  appointments: AppointmentRes[] = [];

  constructor(
    private appointmentService: AppointmentService,
    private router: Router,
    private route: ActivatedRoute,
    private productService: ProductService,
    private oilService: OilService,
    private dialogService: DialogService
  ) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    const userIdStr = localStorage.getItem('userId');
    this.isLoggedIn = !!(token && userIdStr);
    if (this.isLoggedIn && userIdStr) {
      this.userId = parseInt(userIdStr, 10);
    }

    const now = new Date();
    this.currentYear = now.getFullYear();
    this.currentMonth = now.getMonth();

    const queryProductId = Number(this.route.snapshot.queryParamMap.get('productId'));
    this.restorePendingBooking();

    this.generateCalendar();
    this.loadProducts(queryProductId || this.selectedProductId);
    this.loadOils();
    this.loadHolidays();
    if (this.isLoggedIn) {
      this.loadMyAppointments();
    }
  }

  get selectedProduct(): Product | undefined {
    return this.products.find(p => p.productId === Number(this.selectedProductId));
  }

  formatYMD(date: Date): string {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  isToday(date: Date): boolean {
    const today = new Date();
    return date.getFullYear() === today.getFullYear() &&
           date.getMonth() === today.getMonth() &&
           date.getDate() === today.getDate();
  }

  isOutOfRange(date: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const maxDate = new Date(today);
    maxDate.setDate(today.getDate() + 21);
    return date <= today || date > maxDate;
  }

  isDateAvailable(date: Date): boolean {
    const ymd = this.formatYMD(date);
    if (this.holidays.has(ymd)) return false;
    if (date.getDay() === 4) return false;
    if (this.isOutOfRange(date)) return false;
    return (this.availabilityMap.get(ymd) ?? 2) > 0;
  }

  getRemainingSlots(date: Date): number {
    return this.availabilityMap.get(this.formatYMD(date)) ?? 2;
  }

  selectDate(date: Date): void {
    if (!this.isDateAvailable(date)) {
      this.dialogService.alert('此日期已額滿、公休或不在可預約區間（開放明日～未來 21 天）');
      return;
    }
    this.selectedDate = this.formatYMD(date);
    this.selectedTime = '';
    this.error = '';
    this.loadSlotsForDate(this.selectedDate);
  }

  loadSlotsForDate(ymd: string): void {
    this.loadingSlots = true;
    this.appointmentService.getSlots(ymd).subscribe({
      next: (data) => {
        this.slots = data;
        this.loadingSlots = false;
      },
      error: () => {
        this.loadingSlots = false;
      }
    });
  }

  chooseTimeSlot(slot: TimeSlotAvailability): void {
    if (!slot.available) return;
    this.selectedTime = slot.value;
    this.error = '';
  }

  generateCalendar(): void {
    const firstDayOfMonth = new Date(this.currentYear, this.currentMonth, 1);
    const startDayOfWeek = firstDayOfMonth.getDay();
    const daysInCurrentMonth = new Date(this.currentYear, this.currentMonth + 1, 0).getDate();
    const totalDays = 42;

    this.daysInMonth = [];
    const prevMonthDate = new Date(this.currentYear, this.currentMonth, 0);
    const prevMonthDays = prevMonthDate.getDate();
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
      this.daysInMonth.push(new Date(this.currentYear, this.currentMonth - 1, prevMonthDays - i));
    }
    for (let i = 1; i <= daysInCurrentMonth; i++) {
      this.daysInMonth.push(new Date(this.currentYear, this.currentMonth, i));
    }
    const remaining = totalDays - this.daysInMonth.length;
    for (let i = 1; i <= remaining; i++) {
      this.daysInMonth.push(new Date(this.currentYear, this.currentMonth + 1, i));
    }
    this.loadAvailability();
  }

  loadAvailability(): void {
    const startDate = this.daysInMonth[0];
    const endDate = this.daysInMonth[this.daysInMonth.length - 1];
    this.appointmentService.getAvailability(this.formatYMD(startDate), this.formatYMD(endDate)).subscribe({
      next: (data) => {
        this.availabilityMap = new Map(Object.entries(data));
      },
      error: () => {}
    });
  }

  loadMyAppointments(): void {
    this.appointmentService.getMyAppointments().subscribe({
      next: (data) => (this.appointments = data),
      error: () => {}
    });
  }

  loadProducts(preferredProductId?: number): void {
    this.productService.getProducts(false).subscribe({
      next: (data) => {
        this.products = data;
        if (preferredProductId && data.some(p => p.productId === preferredProductId)) {
          this.selectedProductId = preferredProductId;
        } else if (data.length > 0 && !this.selectedProductId) {
          this.selectedProductId = data[0].productId;
        }
      },
      error: () => {}
    });
  }

  loadOils(): void {
    this.oilService.getOils().subscribe({
      next: (data) => (this.oils = data),
      error: () => {}
    });
  }

  loadHolidays(): void {
    this.appointmentService.getHolidays().subscribe({
      next: (data) => {
        this.holidays = new Map<string, string>();
        data.forEach(h => this.holidays.set(h.holidayDate, h.description || '公休'));
      },
      error: () => {}
    });
  }

  prevMonth(): void {
    if (this.currentMonth === 0) { this.currentYear--; this.currentMonth = 11; }
    else { this.currentMonth--; }
    this.generateCalendar();
  }

  nextMonth(): void {
    if (this.currentMonth === 11) { this.currentYear++; this.currentMonth = 0; }
    else { this.currentMonth++; }
    this.generateCalendar();
  }

  goToToday(): void {
    const today = new Date();
    this.currentYear = today.getFullYear();
    this.currentMonth = today.getMonth();
    this.generateCalendar();
  }

  submitAppointment(): void {
    this.error = '';

    if (!this.selectedDate || !this.selectedTime || !this.selectedProductId) {
      this.error = '請先選擇預約日期、可預約時段與芳療課程';
      return;
    }

    if (this.contactPhone && !/^09\d{8}$/.test(this.contactPhone.trim())) {
      this.error = '聯絡手機格式不正確（請輸入 09 開頭共 10 碼，或留空）';
      return;
    }

    if (this.healthNotes.trim() && !this.healthConsentAccepted) {
      this.error = '填寫身心狀態與注意事項備註時，請勾選同意芳療師課前檢視該資訊';
      return;
    }

    if (!this.policyAccepted) {
      this.error = '請先閱讀並勾選同意預約須知與 24 小時前改期規範';
      return;
    }

    if (!this.isLoggedIn) {
      this.savePendingBooking();
      this.dialogService.alert('您的日期與課程已暫存！請先登入或快速註冊會員，登入後將自動帶回繼續送出預約。');
      this.router.navigate(['/login'], { queryParams: { returnUrl: '/reservation' } });
      return;
    }

    this.loading = true;
    const appointmentTime = `${this.selectedDate}T${this.selectedTime}:00`;
    this.appointmentService.create({
      appointmentTime,
      productId: Number(this.selectedProductId),
      oilId: this.selectedOilId ? Number(this.selectedOilId) : null,
      contactPhone: this.contactPhone.trim() || undefined,
      isFirstVisit: this.isFirstVisit,
      pressurePreference: this.pressurePreference,
      aromaPreference: this.aromaPreference,
      healthNotes: this.healthNotes.trim() || undefined,
      healthConsentAccepted: this.healthConsentAccepted
    }).subscribe({
      next: () => {
        this.loading = false;
        sessionStorage.removeItem(PENDING_BOOKING_KEY);
        this.dialogService.alert('預約申請已送出！待芳療師確認後即完成預約，建議至會員中心綁定官方 LINE 接收即時提醒。');
        this.selectedDate = '';
        this.selectedTime = '';
        this.selectedOilId = null;
        this.healthNotes = '';
        this.healthConsentAccepted = false;
        this.loadMyAppointments();
        this.loadAvailability();
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || '預約失敗，請重新確認時段狀態';
      }
    });
  }

  cancelAppointment(appointmentId: number): void {
    this.dialogService.confirm('確定要取消此預約嗎？').subscribe(result => {
      if (result) {
        this.appointmentService.cancel(appointmentId).subscribe({
          next: () => {
            this.dialogService.alert('已取消預約');
            this.loadMyAppointments();
            this.loadAvailability();
            if (this.selectedDate) {
              this.loadSlotsForDate(this.selectedDate);
            }
          },
          error: (err) => {
            this.dialogService.alert(err?.error?.message || '取消預約失敗');
          }
        });
      }
    });
  }

  private savePendingBooking(): void {
    try {
      sessionStorage.setItem(PENDING_BOOKING_KEY, JSON.stringify({
        selectedDate: this.selectedDate,
        selectedTime: this.selectedTime,
        selectedProductId: this.selectedProductId,
        selectedOilId: this.selectedOilId,
        contactPhone: this.contactPhone,
        isFirstVisit: this.isFirstVisit,
        pressurePreference: this.pressurePreference,
        aromaPreference: this.aromaPreference,
        healthNotes: this.healthNotes,
        healthConsentAccepted: this.healthConsentAccepted,
        policyAccepted: this.policyAccepted
      }));
    } catch {
      // ignore storage errors
    }
  }

  private restorePendingBooking(): void {
    const raw = sessionStorage.getItem(PENDING_BOOKING_KEY);
    if (!raw) return;
    try {
      const saved = JSON.parse(raw);
      if (saved.selectedProductId) this.selectedProductId = Number(saved.selectedProductId);
      if (saved.selectedOilId) this.selectedOilId = Number(saved.selectedOilId);
      if (saved.contactPhone) this.contactPhone = saved.contactPhone;
      if (typeof saved.isFirstVisit === 'boolean') this.isFirstVisit = saved.isFirstVisit;
      if (saved.pressurePreference) this.pressurePreference = saved.pressurePreference;
      if (saved.aromaPreference) this.aromaPreference = saved.aromaPreference;
      if (saved.healthNotes) this.healthNotes = saved.healthNotes;
      if (typeof saved.healthConsentAccepted === 'boolean') this.healthConsentAccepted = saved.healthConsentAccepted;
      if (typeof saved.policyAccepted === 'boolean') this.policyAccepted = saved.policyAccepted;
      if (saved.selectedDate) {
        this.selectedDate = saved.selectedDate;
        this.selectedTime = saved.selectedTime || '';
        this.loadSlotsForDate(this.selectedDate);
      }
    } catch {
      sessionStorage.removeItem(PENDING_BOOKING_KEY);
    }
  }
}
