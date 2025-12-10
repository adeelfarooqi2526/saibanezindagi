export type SectionId = 
  | 'home' 
  | 'importance' 
  | 'retirement' 
  | 'problems' 
  | 'abuse' 
  | 'comparison' 
  | 'clubs' 
  | 'solutions' 
  | 'ai-dashboard';

export interface Story {
  name: string;
  status: 'active' | 'struggling';
  content: string;
  advice: string[];
}

export interface AITool {
  id: string;
  title: string;
  icon: string;
  description: string;
  systemPrompt: string;
  inputLabel: string;
  placeholder: string;
}

export interface NavItem {
  id: SectionId;
  label: string;
  icon: any; // Lucide icon component type
}