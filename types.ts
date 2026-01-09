export enum AppStep {
  LANDING = 'LANDING',
  UPLOAD_USER = 'UPLOAD_USER',
  SELECT_TYPE = 'SELECT_TYPE', // Hair or Beard
  SELECT_STYLE = 'SELECT_STYLE', // Specific preset or upload reference
  GENERATING = 'GENERATING',
  RESULT = 'RESULT'
}

export enum StyleCategory {
  HAIR = 'HAIR',
  BEARD = 'BEARD',
  HAIR_COLOR = 'HAIR_COLOR'
}

export interface StyleOption {
  id: string;
  name: string;
  category: StyleCategory;
  description: string; // Used for prompt
  imageUrl: string; // Preview image
}

export interface AppState {
  step: AppStep;
  userImage: string | null; // Base64
  selectedCategory: StyleCategory | null;
  selectedStyle: StyleOption | null;
  uploadedReferenceImage: string | null; // If user uploads their own style ref
  customDescription: string | null; // User typed description
  generatedImage: string | null;
  error: string | null;
}

export interface ComparisonProps {
  original: string;
  generated: string;
}