import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ArticleService } from '../article.service';
import { CommentService, CommentRes, CommentReq } from '../comment.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ImageUrlPipe } from '../pipes/image-url.pipe';
import { DialogService } from '../dialog.service';

@Component({
  selector: 'app-read-article',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ImageUrlPipe],
  templateUrl: './read-article.component.html',
  styleUrls: ['./read-article.component.scss']
})
export class ReadArticleComponent implements OnInit {
  article: any = null;
  articleImages: string[] = [];
  comments: CommentRes[] = [];
  newComment = '';
  isLoggedIn = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private articleService: ArticleService,
    private commentService: CommentService,
    private dialogService: DialogService
  ) {}

  ngOnInit(): void {
    this.isLoggedIn = !!localStorage.getItem('token');
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.loadArticle(id);
      this.loadComments(id);
    }
  }

  loadArticle(id: number): void {
    this.articleService.getArticleById(id).subscribe({
      next: (data) => {
        this.article = data;
        this.articleImages = data?.articleImg
          ? String(data.articleImg).split(',').map((s: string) => s.trim()).filter(Boolean)
          : [];
      },
      error: () => {
        this.article = null;
      }
    });
  }

  loadComments(articleId: number): void {
    this.commentService.getCommentsByArticle(articleId).subscribe({
      next: (data) => (this.comments = data),
      error: () => {}
    });
  }

  getUserInitial(): string {
    const userName = localStorage.getItem('userName');
    return userName ? userName.charAt(0).toUpperCase() : '訪';
  }

  getInitial(name: string): string {
    return name ? name.charAt(0).toUpperCase() : '?';
  }

  getAvatarColor(seed?: string): string {
    const str = seed || localStorage.getItem('userName') || 'user';
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    const hue = Math.abs(hash) % 360;
    return `hsl(${hue}, 26%, 72%)`;
  }

  autoResize(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement;
    textarea.style.height = 'auto';
    textarea.style.height = textarea.scrollHeight + 'px';
  }

  submitComment(): void {
    if (!this.newComment.trim()) return;

    if (!this.isLoggedIn) {
      this.dialogService.alert('請先登入再留言');
      this.router.navigate(['/login'], { queryParams: { returnUrl: this.router.url } });
      return;
    }

    const commentReq: CommentReq = {
      articleId: this.article.articleId,
      content: this.newComment.trim()
    };

    this.commentService.addComment(commentReq).subscribe({
      next: (created) => {
        this.comments.unshift(created);
        this.newComment = '';
      },
      error: (err) => {
        this.dialogService.alert(err?.error?.message || '發表留言失敗，請稍後再試');
      }
    });
  }
}
