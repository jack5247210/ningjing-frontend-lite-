import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs';
import { environment } from '../environments/environment';

export interface EssentialOil {
  oilId: number;
  name: string;
  price: number;
  capacity: string;
  description: string;
  introduce: string;
  oilImg: string;
  stock: number;
  category: string;
  isVisible?: boolean;
}

export interface OilOrderItem {
  itemId: number;
  orderId: number;
  oilId: number;
  quantity: number;
  unitPrice: number;
  oilName?: string;
}

export interface OilOrder {
  orderId: number;
  userId: number;
  orderDate: string;
  totalAmount: number;
  discount: number;
  finalAmount: number;
  giftItem: string | null;
  status: string;
  address: string | null;
  recipientName: string;
  phone: string;
  deliveryMethod: string;
  paymentMethod: string;
  items?: OilOrderItem[];
}

export interface OrderItem {
  oilId: number;
  quantity: number;
}

export interface OrderRequest {
  userId?: number;
  items: OrderItem[];
  address: string | null;
  recipientName: string;
  phone: string;
  deliveryMethod: string;
  paymentMethod: string;
}

export interface OrderResponse {
  orderId: number;
  finalAmount: number;
  giftItem: string;
  discount: number;
}

@Injectable({ providedIn: 'root' })
export class OilService {
  private baseUrl = `${environment.apiBaseUrl}/api`;
  private shopUrl = `${this.baseUrl}/oil-shop`;
  private adminUrl = `${this.baseUrl}/admin/oils`;

  private cartSubject = new BehaviorSubject<any[]>(this.getCart());
  public cart$ = this.cartSubject.asObservable();

  private cartVisibleSubject = new BehaviorSubject<boolean>(false);
  public cartVisible$ = this.cartVisibleSubject.asObservable();

  constructor(private http: HttpClient) {}

  getCategories(): Observable<string[]> {
    return this.http.get<string[]>(`${this.shopUrl}/categories`);
  }

  getOils(category?: string): Observable<EssentialOil[]> {
    let params = new HttpParams();
    if (category) {
      params = params.set('category', category);
    }
    return this.http.get<EssentialOil[]>(`${this.shopUrl}/oils`, { params });
  }

  createOrder(req: OrderRequest): Observable<OrderResponse> {
    return this.http.post<OrderResponse>(`${this.shopUrl}/order`, req);
  }

  getAllOilsForAdmin(): Observable<EssentialOil[]> {
    return this.http.get<EssentialOil[]>(`${this.adminUrl}`);
  }

  createOil(oilData: any): Observable<EssentialOil> {
    return this.http.post<EssentialOil>(`${this.adminUrl}`, oilData);
  }

  updateOil(id: number, oilData: any): Observable<EssentialOil> {
    return this.http.put<EssentialOil>(`${this.adminUrl}/${id}`, oilData);
  }

  deleteOil(id: number): Observable<void> {
    return this.http.delete<void>(`${this.adminUrl}/${id}`);
  }

  toggleOilVisibility(id: number): Observable<void> {
    return this.http.put<void>(`${this.adminUrl}/${id}/toggle-visibility`, {});
  }

  getOilById(id: number): Observable<EssentialOil> {
    return this.http.get<EssentialOil>(`${this.shopUrl}/oils/${id}`);
  }

  private getCartKey(): string {
    const userId = localStorage.getItem('userId');
    return userId ? `oilCart_${userId}` : 'oilCart_guest';
  }

  getCart(): any[] {
    const key = this.getCartKey();
    const cart = localStorage.getItem(key);
    if (cart) {
      try {
        return JSON.parse(cart);
      } catch {
        return [];
      }
    }

    const oldCart = localStorage.getItem('oilCart');
    if (oldCart) {
      try {
        const parsed = JSON.parse(oldCart);
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.saveCart(parsed);
          localStorage.removeItem('oilCart');
          return parsed;
        }
      } catch {
        // ignore invalid legacy JSON
      }
    }
    return [];
  }

  getAllOrders(): Observable<OilOrder[]> {
    return this.http.get<OilOrder[]>(`${this.baseUrl}/admin/orders`);
  }

  getOrderDetail(orderId: number): Observable<OilOrder> {
    return this.http.get<OilOrder>(`${this.baseUrl}/admin/orders/${orderId}`);
  }

  getMyOrderDetail(orderId: number): Observable<OilOrder> {
    return this.http.get<OilOrder>(`${this.shopUrl}/orders/${orderId}`);
  }

  updateOrderStatus(orderId: number, status: string): Observable<void> {
    const params = new HttpParams().set('status', status);
    return this.http.put<void>(`${this.baseUrl}/admin/orders/${orderId}/status`, {}, { params });
  }

  private saveCart(cart: any[]): void {
    const key = this.getCartKey();
    localStorage.setItem(key, JSON.stringify(cart));
    this.cartSubject.next([...cart]);
  }

  addToCart(oil: EssentialOil, quantity: number): void {
    const cart = this.getCart();
    const existing = cart.find(item => item.oilId === oil.oilId);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({
        oilId: oil.oilId,
        name: oil.name,
        price: oil.price,
        quantity,
        oilImg: oil.oilImg
      });
    }
    this.saveCart(cart);
  }

  removeFromCart(oilId: number): void {
    const cart = this.getCart().filter(item => item.oilId !== oilId);
    this.saveCart(cart);
  }

  updateQuantity(oilId: number, quantity: number): void {
    const cart = this.getCart();
    const item = cart.find(i => i.oilId === oilId);
    if (item) {
      item.quantity = Math.max(1, quantity);
      this.saveCart(cart);
    }
  }

  clearCart(): void {
    const key = this.getCartKey();
    localStorage.removeItem(key);
    this.cartSubject.next([]);
  }

  uploadImage(file: File): Observable<{ url: string }> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<{ url: string }>(`${this.adminUrl}/upload-image`, formData);
  }

  toggleCartVisibility(): void {
    this.cartVisibleSubject.next(!this.cartVisibleSubject.value);
  }

  setCartVisibility(visible: boolean): void {
    this.cartVisibleSubject.next(visible);
  }

  refreshCart(): void {
    this.cartSubject.next(this.getCart());
  }

  getMyOrders(): Observable<OilOrder[]> {
    return this.http.get<OilOrder[]>(`${this.shopUrl}/orders/me`);
  }

  getUserOrders(userId: number): Observable<OilOrder[]> {
    return this.http.get<OilOrder[]>(`${this.shopUrl}/orders/user/${userId}`);
  }
}
