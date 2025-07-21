export interface FeedbackItem {
  id: string;
  number: number;
  description: string;
}

export interface Feedback {
  id: string;
  title: string;
  date: string;
  status: 'pending' | 'resolved' | 'rejected';
  description: string;
  photos: string[];
  items: FeedbackItem[];
  response: string;
  responsePhotos: string[];
}

export interface FeedbackHistoryItem {
  id: string;
  sender: 'operator' | 'contractor';
  message: string;
  photos: string[];
  timestamp: string;
  status: 'pending' | 'resolved' | 'rejected';
} 