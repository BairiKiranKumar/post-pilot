import { Injectable, signal } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

export interface ScheduledPost {
  id: string;
  user_id: string;
  draft_id: string;
  unicode_body: string;
  scheduled_for: string;
  status: string;
  linkedin_urn?: string;
  error_message?: string;
  attempts: number;
  created_at: string;
}

export interface Idea {
  id: string;
  source: string;
  title: string;
  url: string;
  raw_text: string;
  status: string;
}

@Injectable({ providedIn: 'root' })
export class SupabaseService {
  // In a real app, you would use environment variables. 
  // For this free backend-less architecture, RLS protects the DB, so the anon key is public.
  private client: SupabaseClient = createClient(
    'https://<your-project-ref>.supabase.co',
    '<your-anon-key>'
  );

  scheduledPosts = signal<ScheduledPost[]>([]);
  ideas = signal<Idea[]>([]);

  constructor() {}

  async loadScheduled() {
    const { data } = await this.client
      .from('scheduled_posts')
      .select('*')
      .order('scheduled_for');
    this.scheduledPosts.set(data ?? []);
  }

  async loadIdeas() {
    const { data } = await this.client
      .from('ideas')
      .select('*')
      .order('created_at', { ascending: false });
    this.ideas.set(data ?? []);
  }

  async generateDraft(ideaText: string, voice: string) {
    const { data, error } = await this.client.functions.invoke('ai-draft', {
      body: { ideaText, voice },
    });
    if (error) {
      console.error('Error calling ai-draft function:', error);
      throw error;
    }
    return data.markdown as string;
  }
}
