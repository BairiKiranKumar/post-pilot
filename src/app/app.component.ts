import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-layout">
      <nav class="sidebar">
        <div class="logo">
          <h1>PostPilot ✈️</h1>
          <p>Backend-less Studio</p>
        </div>
        <ul class="nav-links">
          <li>
            <a routerLink="/composer" routerLinkActive="active">
              <span class="icon">✍️</span> Composer
            </a>
          </li>
          <li>
            <a routerLink="/inbox" routerLinkActive="active">
              <span class="icon">📥</span> Idea Inbox
            </a>
          </li>
          <li>
            <a routerLink="/calendar" routerLinkActive="active">
              <span class="icon">📅</span> Queue
            </a>
          </li>
          <li>
            <a routerLink="/settings" routerLinkActive="active">
              <span class="icon">⚙️</span> Settings
            </a>
          </li>
        </ul>
      </nav>
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-layout {
      display: flex;
      height: 100vh;
    }
    .sidebar {
      width: 260px;
      background: var(--bg-surface);
      border-right: 1px solid var(--border-color);
      display: flex;
      flex-direction: column;
    }
    .logo {
      padding: 2rem 1.5rem;
      border-bottom: 1px solid var(--border-color);
    }
    .logo h1 {
      margin: 0;
      font-size: 1.5rem;
      background: linear-gradient(135deg, #6366f1, #a855f7);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .logo p {
      margin: 0.25rem 0 0 0;
      color: var(--text-muted);
      font-size: 0.875rem;
    }
    .nav-links {
      list-style: none;
      padding: 1rem 0;
      margin: 0;
    }
    .nav-links li a {
      display: flex;
      align-items: center;
      padding: 0.875rem 1.5rem;
      color: var(--text-main);
      text-decoration: none;
      font-weight: 500;
      transition: background 0.2s, color 0.2s;
    }
    .nav-links li a .icon {
      margin-right: 1rem;
      font-size: 1.25rem;
    }
    .nav-links li a:hover {
      background: var(--bg-body);
    }
    .nav-links li a.active {
      background: #6366f111;
      color: #6366f1;
      border-right: 3px solid #6366f1;
    }
    .main-content {
      flex: 1;
      overflow-y: auto;
      background: var(--bg-body);
    }
  `]
})
export class AppComponent {
  title = 'post-pilot';
}
