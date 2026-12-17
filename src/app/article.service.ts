import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ArticleService {
  private apiUrl = `${environment.apiBaseUrl}/api/articles`;

  constructor(private http: HttpClient) {}

  createArticle(articleData: any): Observable<any> {
    return this.http.post(this.apiUrl, articleData);
  }

  getArticles(page: number = 0, size: number = 10, category?: string): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    if (category) {
      params = params.set('category', category);
    }
    return this.http.get(this.apiUrl, { params });
  }

  getArticleById(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  updateArticle(id: number, articleData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, articleData);
  }

  deleteArticle(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getLatestArticles(limit: number = 3): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/latest`, { params: { limit: limit.toString() } });
  }

  getAllCategories(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/categories`);
  }

  uploadImage(file: File): Observable<{ url: string }> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<{ url: string }>(`${this.apiUrl}/upload-image`, formData);
  }

  uploadImages(files: File[]): Observable<{ urls: string[] }> {
    const formData = new FormData();
    files.forEach(file => formData.append('files', file));
    return this.http.post<{ urls: string[] }>(`${this.apiUrl}/upload-images`, formData);
  }
}
