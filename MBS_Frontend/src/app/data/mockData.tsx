export interface Student {
  id: string;
  name: string;
  studentId: string;
  email: string;
  program: string;
  year: string;
  mentorId: string | null;
}

export interface Mentor {
  id: string;
  name: string;
  email: string;
  department: string;
  expertise: string[];
  bio: string;
  officeLocation: string;
  phone: string;
  availability: {
    day: string;
    slots: string[];
  }[];
}

export interface Booking {
  id: string;
  studentId: string;
  mentorId: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  purpose: string;
  notes?: string;
}

export const mockMentors: Mentor[] = [
  {
    id: 'mentor-1',
    name: 'Dr. Sarah Mitchell',
    email: 'sarah.mitchell@university.edu',
    department: 'Computer Science',
    expertise: ['Software Engineering', 'AI/ML', 'Research Methods', 'Career Development'],
    bio: 'Professor of Computer Science with 15 years of experience in software engineering and artificial intelligence. Passionate about guiding students in their academic and career journeys.',
    officeLocation: 'Engineering Building, Room 304',
    phone: '+1 (555) 123-4567',
    availability: [
      { day: 'Monday', slots: ['09:00 AM', '10:00 AM', '02:00 PM', '03:00 PM'] },
      { day: 'Wednesday', slots: ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM'] },
      { day: 'Friday', slots: ['10:00 AM', '11:00 AM', '01:00 PM', '03:00 PM'] },
    ],
  },
  {
    id: 'mentor-2',
    name: 'Prof. James Anderson',
    email: 'james.anderson@university.edu',
    department: 'Business Administration',
    expertise: ['Entrepreneurship', 'Business Strategy', 'Leadership', 'Marketing'],
    bio: 'Associate Professor specializing in entrepreneurship and business strategy. Former startup founder with practical industry experience.',
    officeLocation: 'Business School, Room 205',
    phone: '+1 (555) 234-5678',
    availability: [
      { day: 'Tuesday', slots: ['10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM'] },
      { day: 'Thursday', slots: ['09:00 AM', '10:00 AM', '01:00 PM', '02:00 PM'] },
    ],
  },
  {
    id: 'mentor-3',
    name: 'Dr. Emily Chen',
    email: 'emily.chen@university.edu',
    department: 'Electrical Engineering',
    expertise: ['Circuit Design', 'Embedded Systems', 'IoT', 'Project Management'],
    bio: 'Senior Lecturer in Electrical Engineering with extensive research in embedded systems and IoT applications. Dedicated to student success.',
    officeLocation: 'Engineering Building, Room 412',
    phone: '+1 (555) 345-6789',
    availability: [
      { day: 'Monday', slots: ['10:00 AM', '11:00 AM', '03:00 PM', '04:00 PM'] },
      { day: 'Wednesday', slots: ['10:00 AM', '02:00 PM', '03:00 PM'] },
      { day: 'Friday', slots: ['09:00 AM', '10:00 AM', '02:00 PM'] },
    ],
  },
  {
    id: 'mentor-4',
    name: 'Prof. Michael Roberts',
    email: 'michael.roberts@university.edu',
    department: 'Mathematics',
    expertise: ['Applied Mathematics', 'Statistics', 'Data Science', 'Academic Writing'],
    bio: 'Professor of Mathematics with a focus on applied mathematics and statistical methods. Committed to helping students excel in quantitative fields.',
    officeLocation: 'Science Building, Room 301',
    phone: '+1 (555) 456-7890',
    availability: [
      { day: 'Tuesday', slots: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM'] },
      { day: 'Thursday', slots: ['10:00 AM', '11:00 AM', '01:00 PM', '03:00 PM'] },
    ],
  },
];

export const mockStudents: Student[] = [
  {
    id: 'student-1',
    name: 'Alex Johnson',
    studentId: 'CS2021001',
    email: 'alex.johnson@student.edu',
    program: 'Computer Science',
    year: '3rd Year',
    mentorId: 'mentor-1',
  },
  {
    id: 'student-2',
    name: 'Maria Garcia',
    studentId: 'BA2022045',
    email: 'maria.garcia@student.edu',
    program: 'Business Administration',
    year: '2nd Year',
    mentorId: 'mentor-2',
  },
  {
    id: 'student-3',
    name: 'David Lee',
    studentId: 'EE2021078',
    email: 'david.lee@student.edu',
    program: 'Electrical Engineering',
    year: '3rd Year',
    mentorId: 'mentor-3',
  },
  {
    id: 'student-4',
    name: 'Sophie Taylor',
    studentId: 'MA2020012',
    email: 'sophie.taylor@student.edu',
    program: 'Mathematics',
    year: '4th Year',
    mentorId: 'mentor-4',
  },
  {
    id: 'student-5',
    name: 'Ryan Patel',
    studentId: 'CS2022089',
    email: 'ryan.patel@student.edu',
    program: 'Computer Science',
    year: '2nd Year',
    mentorId: 'mentor-1',
  },
  {
    id: 'student-6',
    name: 'Emma Wilson',
    studentId: 'BA2021034',
    email: 'emma.wilson@student.edu',
    program: 'Business Administration',
    year: '3rd Year',
    mentorId: null,
  },
];

export const mockBookings: Booking[] = [
  {
    id: 'booking-1',
    studentId: 'student-1',
    mentorId: 'mentor-1',
    date: '2025-12-20',
    time: '10:00 AM',
    status: 'confirmed',
    purpose: 'Career guidance discussion',
    notes: 'Want to discuss internship opportunities',
  },
  {
    id: 'booking-2',
    studentId: 'student-2',
    mentorId: 'mentor-2',
    date: '2025-12-19',
    time: '02:00 PM',
    status: 'pending',
    purpose: 'Business plan review',
    notes: 'Need feedback on startup idea',
  },
  {
    id: 'booking-3',
    studentId: 'student-3',
    mentorId: 'mentor-3',
    date: '2025-12-21',
    time: '03:00 PM',
    status: 'confirmed',
    purpose: 'Project guidance',
    notes: 'Embedded systems project help',
  },
  {
    id: 'booking-4',
    studentId: 'student-4',
    mentorId: 'mentor-4',
    date: '2025-12-18',
    time: '10:00 AM',
    status: 'completed',
    purpose: 'Thesis discussion',
    notes: 'Research methodology review',
  },
  {
    id: 'booking-5',
    studentId: 'student-5',
    mentorId: 'mentor-1',
    date: '2025-12-22',
    time: '02:00 PM',
    status: 'pending',
    purpose: 'Course selection advice',
  },
  {
    id: 'booking-6',
    studentId: 'student-1',
    mentorId: 'mentor-1',
    date: '2025-12-15',
    time: '09:00 AM',
    status: 'completed',
    purpose: 'Academic performance review',
  },
  {
    id: 'booking-7',
    studentId: 'student-3',
    mentorId: 'mentor-3',
    date: '2025-12-23',
    time: '10:00 AM',
    status: 'confirmed',
    purpose: 'Industry insights',
  },
];
