import { Routes } from '@angular/router';
import { StoreComponent } from './store/store.component';
import { HomeComponent } from './home/home.component';
import { RegisterComponent } from './register/register.component';
import { AdminComponent } from './admin/admin.component';
import { LogInComponent } from './log-in/log-in.component';
import { EditArticleComponent } from './admin/article/edit-article/edit-article.component';
import { ReadArticleComponent } from './read-article/read-article.component';
import { ListArticleComponent } from './list-article/list-article.component';
import { ConsultComponent } from './consult/consult.component';
import { MemberComponent } from './member/member.component';
import { AboutJoyceComponent } from './about-joyce/about-joyce.component';
import { IntroductionComponent } from './introduction/introduction.component';
import { ProductComponent } from './store/product/product.component';
import { ManageProductComponent } from './admin/product/manage-product/manage-product.component';
import { AppointmentComponent } from './admin/appointment/appointment.component';
import { ManageArticleComponent } from './admin/article/manage-article/manage-article.component';
import { EditProductComponent } from './admin/product/edit-product/edit-product.component';
import { LoginSuccessComponent } from './login-success/login-success.component';
import { OilShopComponent } from './oil-shop/oil-shop.component';
import { ManageOilComponent } from './admin/oil/manage-oil/manage-oil.component';
import { EditOilComponent } from './admin/oil/edit-oil/edit-oil.component';
import { OilCartComponent } from './oil-cart/oil-cart.component';
import { OilComponent } from './store/oil/oil.component';
import { CheckOrderComponent } from './check-order/check-order.component';
import { ManageOilOrderComponent } from './admin/oil/manage-oil-order/manage-oil-order.component';
import { ReservationComponent } from './reservation/reservation.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { ManageHolidayComponent } from './admin/appointment/manage-holiday/manage-holiday.component';
import { OrderHistoryComponent } from './order-history/order-history.component';
import { FaqComponent } from './faq/faq.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { TermsComponent } from './terms/terms.component';
import { authGuard, adminGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: '高雄芳療 SPA 個人工作室' },
  { path: 'about-joyce', component: AboutJoyceComponent, title: '關於芳療師 Joyce' },
  { path: 'introduction', component: IntroductionComponent, title: '空間導覽與品牌理念' },
  { path: 'store', component: StoreComponent, title: '芳香舒壓課程' },
  { path: 'product/:id', component: ProductComponent, title: '課程詳情' },
  { path: 'consult', component: ConsultComponent, title: '今日選香引導' },
  { path: 'faq', component: FaqComponent, title: '常見問題 FAQ' },
  { path: 'privacy-policy', component: PrivacyPolicyComponent, title: '隱私權政策' },
  { path: 'terms', component: TermsComponent, title: '服務條款與退換貨政策' },
  { path: 'oil-shop', component: OilShopComponent, title: '精選精油商城' },
  { path: 'oil/:id', component: OilComponent, title: '精油詳情' },
  { path: 'list-article', component: ListArticleComponent, title: '寧境芳療專欄' },
  { path: 'article/:id', component: ReadArticleComponent, title: '文章閱讀' },
  // Reservation allows guests to browse dates & slots freely; login required on submit
  { path: 'reservation', component: ReservationComponent, title: '線上預約時段' },

  // Auth routes
  { path: 'register', component: RegisterComponent, title: '會員註冊' },
  { path: 'login', component: LogInComponent, title: '會員登入' },
  { path: 'login-success', component: LoginSuccessComponent, title: '登入驗證中' },
  { path: 'forgot-password', component: ForgotPasswordComponent, title: '忘記密碼' },
  { path: 'reset-password', component: ResetPasswordComponent, title: '重設密碼' },

  // Protected Member routes
  { path: 'member', component: MemberComponent, canActivate: [authGuard], title: '會員中心' },
  { path: 'cart', component: OilCartComponent, canActivate: [authGuard], title: '我的購物車' },
  { path: 'check-order', component: CheckOrderComponent, canActivate: [authGuard], title: '確認訂單' },
  { path: 'order-history', component: OrderHistoryComponent, canActivate: [authGuard], title: '歷史訂單' },

  // Protected Admin routes (deduplicated & guarded)
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [adminGuard],
    title: '寧境管理後台',
    children: [
      { path: 'products', component: ManageProductComponent },
      { path: 'products/create', component: EditProductComponent },
      { path: 'products/edit/:id', component: EditProductComponent },
      { path: 'articles', component: ManageArticleComponent },
      { path: 'articles/create', component: EditArticleComponent },
      { path: 'articles/edit/:id', component: EditArticleComponent },
      { path: 'oils', component: ManageOilComponent },
      { path: 'oils/create', component: EditOilComponent },
      { path: 'oils/edit/:id', component: EditOilComponent },
      { path: 'oil-orders', component: ManageOilOrderComponent },
      { path: 'appointments', component: AppointmentComponent },
      { path: 'holidays', component: ManageHolidayComponent },
      { path: '', redirectTo: 'products', pathMatch: 'full' }
    ]
  },

  { path: '**', redirectTo: '' }
];
