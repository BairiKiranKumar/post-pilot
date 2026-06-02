import { Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  standalone: true,
  template: `
    <div class="settings-container">
      <h2>Settings</h2>
      
      <div class="settings-card">
        <h3>LinkedIn Integration</h3>
        <p class="desc">Connect your account to allow Supabase Edge Functions to publish on your behalf.</p>
        
        <div class="connection-status disconnected">
          <div class="status-indicator"></div>
          <span>Not Connected</span>
        </div>
        
        <button class="btn-connect">Connect LinkedIn</button>
      </div>

      <div class="settings-card">
        <h3>Brand Voice Profiles</h3>
        <p class="desc">Define the personas the AI will use to draft your posts.</p>
        
        <div class="voice-list">
          <div class="voice-item">
            <h4>Founder Voice</h4>
            <p>Direct, authentic, slightly contrarian. Focuses on lessons learned and metrics.</p>
          </div>
          <button class="btn-add">+ Add Profile</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .settings-container {
      padding: 2rem;
      max-width: 600px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }
    .settings-card {
      background: var(--bg-surface);
      border: 1px solid var(--border-color);
      border-radius: 12px;
      padding: 1.5rem;
    }
    .desc {
      color: var(--text-muted);
      margin: 0.5rem 0 1.5rem;
      font-size: 0.9375rem;
    }
    .connection-status {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 1.5rem;
      font-weight: 500;
    }
    .status-indicator {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #ef4444;
    }
    .btn-connect {
      padding: 0.75rem 1.5rem;
      background: #0077b5; /* LinkedIn Blue */
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
    }
    .voice-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .voice-item {
      padding: 1rem;
      border: 1px solid var(--border-color);
      border-radius: 8px;
      background: var(--bg-body);
    }
    .voice-item h4 {
      margin: 0 0 0.5rem 0;
    }
    .voice-item p {
      margin: 0;
      color: var(--text-muted);
      font-size: 0.875rem;
    }
    .btn-add {
      padding: 0.75rem;
      background: transparent;
      border: 1px dashed var(--border-color);
      color: var(--text-main);
      border-radius: 8px;
      cursor: pointer;
    }
  `]
})
export class SettingsComponent {}
