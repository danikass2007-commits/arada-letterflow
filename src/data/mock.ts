import { User, Letter } from '../types';

export const mockUsers: User[] = [
  { id: '1', name: 'System Admin', role: 'ADMIN', email: 'admin@arada.gov', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin' },
  { id: '2', name: 'Saba Secretary', role: 'SECRETARY', email: 'saba@arada.gov', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=saba' },
  { id: '3', name: 'Abebe Manager', role: 'MANAGER', email: 'abebe@arada.gov', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=abebe' },
  { id: '4', name: 'Desta Director', role: 'DIRECTOR', email: 'desta@arada.gov', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=desta', department: 'Land Usage' },
  { id: '5', name: 'Kebede Team Leader', role: 'TEAM_LEADER', email: 'kebede@arada.gov', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kebede', department: 'Land Usage' },
  { id: '6', name: 'Hanna Officer', role: 'OFFICER', email: 'hanna@arada.gov', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=hanna', department: 'Land Usage' },
];

export const mockLetters: Letter[] = [
  {
    id: '101',
    letterNumber: 'ARADA/2024/001',
    title: 'Land Tenure Inquiry',
    description: 'Request for verification of land ownership for Plot 452.',
    sender: 'City Planning Dept',
    receivedDate: '2024-05-20',
    status: 'UPLOADED',
    currentAssigneeRole: 'MANAGER',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    history: [
      { id: 'h1', action: 'Uploaded and Registered', performedBy: '2', timestamp: '2024-05-20T10:00:00Z', comment: 'Initial entry' }
    ]
  },
  {
    id: '102',
    letterNumber: 'ARADA/2024/002',
    title: 'Boundary Dispute Resolution',
    description: 'Official complaint regarding boundary overlap between two neighboring properties.',
    sender: 'Private Citizen - John Doe',
    receivedDate: '2024-05-21',
    status: 'PENDING_DIRECTOR',
    currentAssigneeRole: 'DIRECTOR',
    assignedToUser: '4',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    history: [
      { id: 'h2', action: 'Uploaded and Registered', performedBy: '2', timestamp: '2024-05-21T09:00:00Z' },
      { id: 'h3', action: 'Assigned to Director', performedBy: '3', timestamp: '2024-05-21T11:00:00Z', targetRole: 'DIRECTOR', targetUser: '4' }
    ]
  },
  {
    id: '103',
    letterNumber: 'ARADA/2024/003',
    title: 'New Commercial Development Plan',
    description: 'Plan submission for a new commercial building in Arada District.',
    sender: 'Global Developers LLC',
    receivedDate: '2024-05-22',
    status: 'PENDING_OFFICER',
    currentAssigneeRole: 'OFFICER',
    assignedToUser: '6',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    history: [
      { id: 'h4', action: 'Uploaded and Registered', performedBy: '2', timestamp: '2024-05-22T08:00:00Z' },
      { id: 'h5', action: 'Assigned to Director', performedBy: '3', timestamp: '2024-05-22T09:00:00Z', targetRole: 'DIRECTOR', targetUser: '4' },
      { id: 'h6', action: 'Assigned to Team Leader', performedBy: '4', timestamp: '2024-05-22T10:00:00Z', targetRole: 'TEAM_LEADER', targetUser: '5' },
      { id: 'h7', action: 'Assigned to Officer', performedBy: '5', timestamp: '2024-05-22T11:00:00Z', targetRole: 'OFFICER', targetUser: '6' }
    ]
  }
];