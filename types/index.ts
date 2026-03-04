export interface Proposal {
  id: string;
  url: string;
  prompt_used: string;
  content: string;
  proposal: string;
  created_at: string;
}

export interface PromptTemplate {
  id: string;
  name: string;
  template: string;
  updated_at: string;
}

export interface CrawlResult {
  content: string;
  title: string;
}
