import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SupabaseService } from '../../core/supabase.service';

@Component({
  selector: 'app-inbox',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="inbox-container">
      <div class="header">
        <h2>Idea Inbox</h2>
        <p class="subtitle">Content captured from public sources (HN, Reddit, RSS)</p>
      </div>

      <div class="idea-list">
        <div class="idea-card" *ngFor="let idea of ideas()">
          <div class="idea-meta">
            <span class="source-badge" [ngClass]="idea.source">{{ idea.source }}</span>
            <span class="status">{{ idea.status }}</span>
          </div>
          <h3 class="title">{{ idea.title }}</h3>
          <p class="raw-text" *ngIf="idea.raw_text && idea.raw_text !== idea.title">{{ idea.raw_text }}</p>
          <div class="actions">
            <button class="btn-draft">Draft Post</button>
            <a [href]="idea.url" target="_blank" class="btn-link" *ngIf="idea.url">Source ↗</a>
          </div>
        </div>

        <div class="empty-state" *ngIf="ideas().length === 0">
          <div class="icon">📥</div>
          <h3>Inbox is empty</h3>
          <p>Your scheduled edge functions will pull in ideas automatically.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .inbox-container {
      padding: 2rem;
      max-width: 800px;
      margin: 0 auto;
    }
    .header {
      margin-bottom: 2rem;
    }
    .subtitle {
      color: var(--text-muted);
      margin-top: 0.5rem;
    }
    .idea-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    .idea-card {
      background: var(--bg-surface);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 1.5rem;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .idea-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(0,0,0,0.06);
    }
    .idea-meta {
      display: flex;
      justify-content: space-between;
      margin-bottom: 1rem;
    }
    .source-badge {
      font-size: 0.75rem;
      padding: 0.25rem 0.75rem;
      border-radius: 999px;
      font-weight: 600;
      text-transform: uppercase;
      background: var(--bg-body);
      color: var(--text-muted);
    }
    .source-badge.hn { background: #ff660022; color: #ff6600; }
    .source-badge.reddit { background: #ff450022; color: #ff4500; }
    
    .status {
      font-size: 0.875rem;
      color: var(--text-muted);
    }
    .title {
      font-size: 1.25rem;
      margin: 0 0 0.5rem 0;
      color: var(--text-main);
    }
    .raw-text {
      color: var(--text-muted);
      font-size: 0.9375rem;
      line-height: 1.5;
      margin-bottom: 1.5rem;
    }
    .actions {
      display: flex;
      gap: 1rem;
      align-items: center;
      margin-top: 1rem;
      padding-top: 1rem;
      border-top: 1px solid var(--border-color);
    }
    .btn-draft {
      padding: 0.5rem 1rem;
      background: var(--accent-color);
      color: white;
      border: none;
      border-radius: 6px;
      font-weight: 500;
      cursor: pointer;
    }
    .btn-link {
      color: var(--text-muted);
      text-decoration: none;
      font-size: 0.875rem;
    }
    .empty-state {
      text-align: center;
      padding: 4rem 2rem;
      background: var(--bg-surface);
      border-radius: 12px;
      border: 1px dashed var(--border-color);
    }
    .empty-state .icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }
  `]
})
export class InboxComponent implements OnInit {
  supabase = inject(SupabaseService);
  ideas = this.supabase.ideas;

  ngOnInit() {
    this.supabase.loadIdeas().catch(() => {
      // Mock data for display purposes
      this.ideas.set([
        {
          id: '1',
          source: 'hn',
          title: 'Ask HN: What is your stack for side projects in 2026?',
          url: 'https://news.ycombinator.com',
          raw_text: 'Looking for fast, cheap, and robust architectures without managing servers.',
          status: 'new'
        }
      ]);
    });
  }
}
