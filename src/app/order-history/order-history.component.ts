import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { OilService, OilOrder } from '../oil.service';
import { MemberSidebarComponent } from '../member-sidebar/member-sidebar.component';

@Component({
  selector: 'app-order-history',
  standalone: true,
  imports: [CommonModule, RouterLink, MemberSidebarComponent],
  templateUrl: './order-history.component.html',
  styleUrls: ['./order-history.component.scss']
})
export class OrderHistoryComponent implements OnInit {
  orders: OilOrder[] = [];
  loading = false;
  error = '';
  expandedOrderId: number | null = null;

  constructor(private oilService: OilService, private router: Router) {}

  ngOnInit(): void {
    if (!localStorage.getItem('token')) {
      this.router.navigate(['/login'], { queryParams: { returnUrl: '/order-history' } });
      return;
    }
    this.loadOrders();
  }

  loadOrders(): void {
    this.loading = true;
    this.oilService.getMyOrders().subscribe({
      next: (data) => {
        this.orders = data.sort((a, b) =>
          new Date(b.orderDate).getTime() - new Date(a.orderDate).getTime()
        );
        this.loading = false;
      },
      error: () => {
        this.error = '無法載入歷史訂單，請稍後再試';
        this.loading = false;
      }
    });
  }

  toggleDetail(orderId: number): void {
    if (this.expandedOrderId === orderId) {
      this.expandedOrderId = null;
    } else {
      this.expandedOrderId = orderId;
      const order = this.orders.find(o => o.orderId === orderId);
      if (order && (!order.items || order.items.length === 0)) {
        this.loadOrderItems(orderId);
      }
    }
  }

  loadOrderItems(orderId: number): void {
    this.oilService.getMyOrderDetail(orderId).subscribe({
      next: (data) => {
        const order = this.orders.find(o => o.orderId === orderId);
        if (order) order.items = data.items;
      },
      error: () => {}
    });
  }

  getStatusLabel(status: string): string {
    const map: Record<string, string> = {
      pending: '待處理',
      paid: '已付款',
      processing: '備貨中',
      shipped: '已出貨',
      completed: '已完成',
      cancelled: '已取消'
    };
    return map[status] || status;
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'pending': return 'status-pending';
      case 'paid':
      case 'processing': return 'status-paid';
      case 'shipped': return 'status-shipped';
      case 'completed': return 'status-completed';
      case 'cancelled': return 'status-cancelled';
      default: return '';
    }
  }
}
