// Dummy data for the Book Exchange Platform
// This simulates a backend database

// Current user configuration (legacy - now using Auth module)
// This is kept for backward compatibility with existing code
// New code should use Auth.getCurrentUser() instead
let currentUser = null;

// Sync currentUser with Auth module if available (will be set after Auth loads)
// For backward compatibility, we initialize with a fallback
// In production, this would be removed and all code would use Auth.getCurrentUser()

// Categories/Departments
const categories = [
  'Computer Science',
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Engineering',
  'Business',
  'Literature'
];

// Course codes by category
const courseCodes = {
  'Computer Science': ['CS101', 'CS201', 'CS301', 'CS401', 'CS501'],
  'Mathematics': ['MATH101', 'MATH201', 'MATH301', 'MATH401'],
  'Physics': ['PHYS101', 'PHYS201', 'PHYS301'],
  'Chemistry': ['CHEM101', 'CHEM201', 'CHEM301'],
  'Biology': ['BIO101', 'BIO201', 'BIO301'],
  'Engineering': ['ENG101', 'ENG201', 'ENG301'],
  'Business': ['BUS101', 'BUS201', 'BUS301'],
  'Literature': ['LIT101', 'LIT201', 'LIT301']
};

// Conditions
const conditions = ['New', 'Like New', 'Good', 'Fair', 'Poor'];

// Listings data
let listings = [
  {
    id: 1,
    title: 'Introduction to Algorithms',
    author: 'Cormen, Leiserson, Rivest, Stein',
    edition: '3rd',
    courseCode: 'CS301',
    category: 'Computer Science',
    condition: 'Good',
    type: 'sell',
    price: 45.00,
    status: 'available',
    ownerId: 2,
    ownerName: 'Jane Smith',
    ownerEmail: 'jane.smith@university.edu',
    createdAt: '2024-01-15',
    description: 'Well-maintained textbook with some highlighting. Perfect for CS301 course.'
  },
  {
    id: 2,
    title: 'Calculus: Early Transcendentals',
    author: 'James Stewart',
    edition: '8th',
    courseCode: 'MATH201',
    category: 'Mathematics',
    condition: 'Like New',
    type: 'exchange',
    status: 'available',
    ownerId: 3,
    ownerName: 'Mike Johnson',
    ownerEmail: 'mike.j@university.edu',
    createdAt: '2024-01-20',
    description: 'Barely used, looking to exchange for Physics textbook.'
  },
  {
    id: 3,
    title: 'Database Systems',
    author: 'Silberschatz, Korth, Sudarshan',
    edition: '6th',
    courseCode: 'CS401',
    category: 'Computer Science',
    condition: 'Fair',
    type: 'sell',
    price: 30.00,
    status: 'reserved',
    reservedBy: 1,
    ownerId: 4,
    ownerName: 'Sarah Williams',
    ownerEmail: 'sarah.w@university.edu',
    createdAt: '2024-01-10',
    description: 'Some wear but all pages intact.'
  },
  {
    id: 4,
    title: 'Organic Chemistry',
    author: 'Paula Yurkanis Bruice',
    edition: '7th',
    courseCode: 'CHEM301',
    category: 'Chemistry',
    condition: 'New',
    type: 'sell',
    price: 120.00,
    status: 'sold',
    ownerId: 5,
    ownerName: 'David Brown',
    ownerEmail: 'david.b@university.edu',
    createdAt: '2023-12-05',
    description: 'Brand new, never opened.'
  },
  {
    id: 5,
    title: 'Linear Algebra',
    author: 'David Lay',
    edition: '5th',
    courseCode: 'MATH301',
    category: 'Mathematics',
    condition: 'Good',
    type: 'exchange',
    status: 'available',
    ownerId: 1,
    ownerName: 'John Doe',
    ownerEmail: 'john.doe@university.edu',
    createdAt: '2024-01-25',
    description: 'Looking to exchange for any CS textbook.'
  },
  {
    id: 6,
    title: 'Physics for Scientists and Engineers',
    author: 'Serway & Jewett',
    edition: '10th',
    courseCode: 'PHYS201',
    category: 'Physics',
    condition: 'Like New',
    type: 'sell',
    price: 85.00,
    status: 'expired',
    ownerId: 6,
    ownerName: 'Emily Davis',
    ownerEmail: 'emily.d@university.edu',
    createdAt: '2023-11-20',
    description: 'Excellent condition, minimal wear.'
  }
];

// Messages data
let messages = [
  {
    id: 1,
    fromId: 2,
    fromName: 'Jane Smith',
    toId: 1,
    toName: 'John Doe',
    subject: 'Re: Introduction to Algorithms',
    body: 'Hi! I\'m interested in your listing. Is it still available?',
    listingId: 1,
    createdAt: '2024-01-16T10:30:00',
    read: false
  },
  {
    id: 2,
    fromId: 1,
    fromName: 'John Doe',
    toId: 2,
    toName: 'Jane Smith',
    subject: 'Re: Introduction to Algorithms',
    body: 'Yes, it\'s still available! Would you like to meet on campus?',
    listingId: 1,
    createdAt: '2024-01-16T14:20:00',
    read: true
  },
  {
    id: 3,
    fromId: 3,
    fromName: 'Mike Johnson',
    toId: 1,
    toName: 'John Doe',
    subject: 'Exchange Proposal',
    body: 'I saw your Linear Algebra listing. Would you be interested in exchanging for my Calculus book?',
    listingId: 5,
    createdAt: '2024-01-26T09:15:00',
    read: false
  }
];

// Proposals data
let proposals = [
  {
    id: 1,
    listingId: 2,
    listingTitle: 'Calculus: Early Transcendentals',
    proposedListingId: 5,
    proposedListingTitle: 'Linear Algebra',
    fromId: 1,
    fromName: 'John Doe',
    toId: 3,
    toName: 'Mike Johnson',
    status: 'pending',
    message: 'I have Linear Algebra in good condition. Would love to exchange!',
    createdAt: '2024-01-26T10:00:00',
    respondedAt: null
  },
  {
    id: 2,
    listingId: 5,
    listingTitle: 'Linear Algebra',
    proposedListingId: 2,
    proposedListingTitle: 'Calculus: Early Transcendentals',
    fromId: 3,
    fromName: 'Mike Johnson',
    toId: 1,
    toName: 'John Doe',
    status: 'accepted',
    message: 'Great! Let\'s exchange next week.',
    createdAt: '2024-01-25T15:30:00',
    respondedAt: '2024-01-26T11:00:00'
  }
];

// Users data (for admin)
const users = [
  { id: 1, username: 'johndoe', email: 'john.doe@university.edu', name: 'John Doe', role: 'student', blocked: false },
  { id: 2, username: 'janesmith', email: 'jane.smith@university.edu', name: 'Jane Smith', role: 'student', blocked: false },
  { id: 3, username: 'mikej', email: 'mike.j@university.edu', name: 'Mike Johnson', role: 'student', blocked: false },
  { id: 4, username: 'sarahw', email: 'sarah.w@university.edu', name: 'Sarah Williams', role: 'student', blocked: false },
  { id: 5, username: 'davidb', email: 'david.b@university.edu', name: 'David Brown', role: 'student', blocked: true },
  { id: 6, username: 'emilyd', email: 'emily.d@university.edu', name: 'Emily Davis', role: 'student', blocked: false },
  { id: 7, username: 'admin', email: 'admin@university.edu', name: 'Admin User', role: 'admin', blocked: false }
];

// Helper functions to get data
function getListings() {
  return listings;
}

function getListingById(id) {
  return listings.find(l => l.id === parseInt(id));
}

function getUserListings(userId) {
  if (!userId) return [];
  return listings.filter(l => l.ownerId === userId);
}

function getMessagesForUser(userId) {
  if (!userId) return [];
  return messages.filter(m => m.fromId === userId || m.toId === userId);
}

function getProposalsForUser(userId) {
  if (!userId) return [];
  return proposals.filter(p => p.fromId === userId || p.toId === userId);
}

function getUnreadMessageCount(userId) {
  if (!userId) return 0;
  return messages.filter(m => m.toId === userId && !m.read).length;
}

function getPendingProposalCount(userId) {
  if (!userId) return 0;
  return proposals.filter(p => p.toId === userId && p.status === 'pending').length;
}

// Functions to update data (simulate API calls)
function updateListingStatus(listingId, status, reservedBy = null) {
  const listing = listings.find(l => l.id === listingId);
  if (listing) {
    listing.status = status;
    if (reservedBy) {
      listing.reservedBy = reservedBy;
    } else {
      delete listing.reservedBy;
    }
  }
}

function addMessage(message) {
  const newMessage = {
    ...message,
    id: messages.length + 1,
    createdAt: new Date().toISOString(),
    read: false
  };
  messages.push(newMessage);
  return newMessage;
}

function markMessageAsRead(messageId) {
  const message = messages.find(m => m.id === messageId);
  if (message) {
    message.read = true;
  }
}

function addProposal(proposal) {
  const newProposal = {
    ...proposal,
    id: proposals.length + 1,
    status: 'pending',
    createdAt: new Date().toISOString(),
    respondedAt: null
  };
  proposals.push(newProposal);
  return newProposal;
}

function updateProposalStatus(proposalId, status) {
  const proposal = proposals.find(p => p.id === proposalId);
  if (proposal) {
    proposal.status = status;
    proposal.respondedAt = new Date().toISOString();
  }
}

function addListing(listing) {
  // Get current user from Auth if available, otherwise fallback to currentUser
  let user = null;
  if (typeof Auth !== 'undefined' && Auth.isLoggedIn()) {
    user = Auth.getCurrentUser();
  } else if (typeof currentUser !== 'undefined') {
    user = currentUser;
  }
  
  if (!user) {
    console.error('Cannot add listing: user not authenticated');
    return null;
  }

  const newListing = {
    ...listing,
    id: listings.length + 1,
    status: 'available',
    ownerId: user.id,
    ownerName: user.name,
    ownerEmail: user.email,
    createdAt: new Date().toISOString().split('T')[0]
  };
  listings.push(newListing);
  return newListing;
}

function deleteListing(listingId) {
  listings = listings.filter(l => l.id !== listingId);
}

function updateUserBlockStatus(userId, blocked) {
  const user = users.find(u => u.id === userId);
  if (user) {
    user.blocked = blocked;
  }
}

// Sync currentUser after Auth module loads (for backward compatibility)
// This allows code that uses currentUser directly to still work
if (typeof window !== 'undefined') {
  // Run after DOM and scripts are loaded
  function syncCurrentUser() {
    if (typeof Auth !== 'undefined' && Auth.isLoggedIn()) {
      currentUser = Auth.getCurrentUser();
    }
  }
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncCurrentUser);
  } else {
    // Already loaded, try to sync immediately
    setTimeout(syncCurrentUser, 100);
  }
}

