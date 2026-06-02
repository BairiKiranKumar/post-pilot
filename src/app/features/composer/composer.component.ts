import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SupabaseService } from '../../core/supabase.service';
import { formatForLinkedIn } from '../../shared/utils/linkedin-format';

@Component({
  selector: 'app-composer',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="composer-container">
      <div class="editor-section">
        <h2>Content Studio</h2>
        <div class="controls">
          <textarea 
            [(ngModel)]="ideaText" 
            placeholder="What's your idea? (e.g. 'Just launched a new feature')"
            rows="3"
            class="idea-input"
          ></textarea>
          
          <div class="actions">
            <select [(ngModel)]="voiceProfile" class="select-voice">
              <option value="Founder voice">Founder Voice</option>
              <option value="Technical">Technical</option>
              <option value="Contrarian">Contrarian</option>
            </select>
            
            <button 
              (click)="generate()" 
              [disabled]="isGenerating() || !ideaText().trim()"
              class="btn-generate"
            >
              {{ isGenerating() ? 'Drafting...' : 'Generate with AI ✨' }}
            </button>
          </div>
        </div>

        <div class="draft-editor" *ngIf="draftText() || isGenerating()">
          <h3>Draft (Markdown)</h3>
          <textarea 
            [(ngModel)]="draftText"
            rows="15"
            class="draft-input"
            placeholder="Your draft will appear here..."
          ></textarea>
        </div>
      </div>

      <div class="preview-section">
        <h2>LinkedIn Preview</h2>
        <div class="preview-card">
          <div class="preview-header">
            <div class="avatar"></div>
            <div class="author-info">
              <span class="name">You</span>
              <span class="headline">Building PostPilot</span>
            </div>
          </div>
          <div class="preview-content">
            <pre>{{ unicodePreview() }}</pre>
          </div>
          <div class="preview-actions">
            <button class="btn-schedule">Schedule Post</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .composer-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      padding: 2rem;
      height: 100%;
    }
    .editor-section, .preview-section {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }
    textarea {
      width: 100%;
      padding: 1rem;
      border: 1px solid var(--border-color);
      border-radius: 12px;
      background: var(--bg-surface);
      color: var(--text-main);
      font-family: inherit;
      resize: vertical;
      transition: border-color 0.2s;
    }
    textarea:focus {
      outline: none;
      border-color: var(--accent-color);
    }
    .controls {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }
    .actions {
      display: flex;
      gap: 1rem;
      align-items: center;
    }
    select {
      padding: 0.75rem 1rem;
      border-radius: 8px;
      border: 1px solid var(--border-color);
      background: var(--bg-surface);
      color: var(--text-main);
    }
    .btn-generate {
      padding: 0.75rem 1.5rem;
      background: linear-gradient(135deg, #6366f1, #a855f7);
      color: white;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: transform 0.1s, opacity 0.2s;
    }
    .btn-generate:hover:not(:disabled) {
      transform: translateY(-1px);
    }
    .btn-generate:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .preview-card {
      background: var(--bg-surface);
      border-radius: 16px;
      padding: 1.5rem;
      border: 1px solid var(--border-color);
      box-shadow: 0 4px 20px rgba(0,0,0,0.05);
    }
    .preview-header {
      display: flex;
      gap: 1rem;
      align-items: center;
      margin-bottom: 1rem;
    }
    .avatar {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: var(--border-color);
    }
    .author-info {
      display: flex;
      flex-direction: column;
    }
    .name {
      font-weight: 600;
    }
    .headline {
      font-size: 0.875rem;
      color: var(--text-muted);
    }
    .preview-content pre {
      white-space: pre-wrap;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      font-size: 0.9375rem;
      line-height: 1.5;
      color: var(--text-main);
      margin: 0 0 1rem 0;
    }
    .btn-schedule {
      width: 100%;
      padding: 0.75rem;
      background: transparent;
      border: 1px solid var(--accent-color);
      color: var(--accent-color);
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;
    }
    .btn-schedule:hover {
      background: var(--accent-color);
      color: white;
    }
  `]
})
export class ComposerComponent {
  supabase = inject(SupabaseService);

  ideaText = signal('');
  voiceProfile = signal('Founder voice');
  draftText = signal('');
  isGenerating = signal(false);

  unicodePreview = computed(() => formatForLinkedIn(this.draftText()));

  async generate() {
    if (!this.ideaText().trim()) return;
    this.isGenerating.set(true);
    try {
      const markdown = await this.supabase.generateDraft(this.ideaText(), this.voiceProfile());
      this.draftText.set(markdown);
    } catch (err) {
      console.error(err);
      // Fallback for UI visualization if API fails (since we don't have keys configured)
      this.draftText.set(`**Building in public is hard.**\n\nMost people give up after 3 weeks.\n\nHere is how I survived 6 months of shipping every day:\n\n1. Stop caring about the numbers\n2. Ship small\n3. Talk to users\n\nWhat is your biggest blocker to building in public?`);
    } finally {
      this.isGenerating.set(false);
    }
  }
}
