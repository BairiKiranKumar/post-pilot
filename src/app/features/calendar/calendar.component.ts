import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SupabaseService } from '../../core/supabase.service';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="calendar-container">
      <h2>Publishing Queue</h2>
      
      <div class="queue-list">
        <div class="queue-card" *ngFor="let post of posts()">
          <div class="post-meta">
            <span class="badge" [ngClass]="post.status">{{ post.status }}</span>
            <span class="time">{{ post.scheduled_for | date:'medium' }}</span>
          </div>
          <div class="post-content">
            <pre>{{ post.unicode_body }}</pre>
          </div>
          <div class="actions">
            <button class="btn-reschedule">Reschedule</button>
            <button class="btn-cancel">Cancel</button>
          </div>
        </div>

        <div class="empty-state" *ngIf="posts().length === 0">
          <div class="icon">📅</div>
          <h3>Queue is empty</h3>
          <p>Draft a post in the Composer to schedule it here.</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .calendar-container {
      padding: 2rem;
      max-width: 800px;
      margin: 0 auto;
    }
    .queue-list {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      margin-top: 2rem;
    }
    .queue-card {
      background: var(--bg-surface);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 1.5rem;
    }
    .post-meta {
      display: flex;
      justify-content: space-between;
      margin-bottom: 1rem;
      align-items: center;
    }
    .badge {
      font-size: 0.75rem;
      padding: 0.25rem 0.75rem;
      border-radius: 999px;
      font-weight: 600;
      text-transform: uppercase;
    }
    .badge.scheduled { background: #e0f2fe; color: #0284c7; }
    .badge.published { background: #dcfce7; color: #16a34a; }
    .badge.failed { background: #fee2e2; color: #dc2626; }
    
    .time {
      color: var(--text-muted);
      font-size: 0.875rem;
    }
    .post-content pre {
      white-space: pre-wrap;
      font-family: inherit;
      color: var(--text-main);
      margin: 0;
      background: var(--bg-body);
      padding: 1rem;
      border-radius: 8px;
    }
    .actions {
      display: flex;
      gap: 1rem;
      margin-top: 1rem;
    }
    button {
      padding: 0.5rem 1rem;
      background: transparent;
      border: 1px solid var(--border-color);
      color: var(--text-main);
      border-radius: 6px;
      cursor: pointer;
    }
    button:hover {
      background: var(--bg-body);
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
export class CalendarComponent implements OnInit {
  supabase = inject(SupabaseService);
  posts = this.supabase.scheduledPosts;

  ngOnInit() {
    this.supabase.loadScheduled().catch(() => {
      // Mock data
      this.posts.set([
        {
          id: '1',
          user_id: 'user_1',
          draft_id: 'draft_1',
          unicode_body: 'This is a scheduled post using 𝗨𝗻𝗶𝗰𝗼𝗱𝗲.',
          scheduled_for: new Date(Date.now() + 3600000).toISOString(),
          status: 'scheduled',
          attempts: 0,
          created_at: new Date().toISOString()
        }
      ]);
    });
  }
}
