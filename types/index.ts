export interface User {
  id: string;
  email: string;
  displayName: string;
  age: number;
  bio: string;
  flavor: string;
  interests: string[];
  photoUrl: string;
}

export interface Profile {
  id: string;
  displayName: string;
  age: number;
  bio: string;
  flavor: string;
  interests: string[];
  photoUrl: string;
}

export interface Match {
  id: string;
  profile: Profile;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  content: string;
  createdAt: string;
}

export interface Chatroom {
  id: string;
  name: string;
  ageMin: number;
  ageMax: number;
  description: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
}
