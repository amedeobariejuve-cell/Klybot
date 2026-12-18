export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export type WorkspaceTab = 'preview' | 'code';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  html?: string;
  image?: string; // base64 preview if attached
  timestamp: Date;
}

export interface UserProfile {
  name: string;
  email: string;
  plan: 'Free' | 'Starter' | 'Pro' | 'Enterprise';
  avatar: string;
}

export interface CreditPackage {
  id: string;
  name: string;
  credits: number;
  price: string;
  popular?: boolean;
}
