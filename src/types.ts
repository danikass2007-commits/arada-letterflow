export type Role = 'ADMIN' | 'SECRETARY' | 'MANAGER' | 'DIRECTOR' | 'TEAM_LEADER' | 'OFFICER';

export type LetterStatus = 
  | 'UPLOADED' 
  | 'PENDING_DIRECTOR' 
  | 'PENDING_TEAM_LEADER' 
  | 'PENDING_OFFICER' 
  | 'IN_PROGRESS' 
  | 'COMPLETED' 
  | 'ROLLBACK';

export interface User {
  id: string;
  name: string;
  role: Role;
  email: string;
  avatar?: string;
  department?: string;
}

export interface Letter {
  id: string;
  letterNumber: string;
  title: string;
  description: string;
  sender: string;
  receivedDate: string;
  status: LetterStatus;
  fileUrl: string;
  currentAssigneeRole: Role;
  assignedToUser?: string; // User ID
  history: LetterHistory[];
}

export interface LetterHistory {
  id: string;
  action: string;
  performedBy: string; // User ID
  timestamp: string;
  comment?: string;
  targetRole?: Role;
  targetUser?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}