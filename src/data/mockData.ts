import type { AuditEvent, Candidate, ElectionMetric, LoginFormData, SignupFormData } from '../types'

export const metrics: ElectionMetric[] = [
  {
    label: 'Registered Voters',
    value: '34,218',
    detail: 'Total eligible students in the university registry.',
  },
  {
    label: 'Ballots Cast',
    value: '18,406',
    detail: 'Securely recorded and encrypted votes.',
  },
  {
    label: 'Security Checks',
    value: '100%',
    detail: 'Active identity verification for all sessions.',
  },
  {
    label: 'Audit Nodes',
    value: '12',
    detail: 'Decentralized integrity verification points.',
  },
]

export const platformPillars = [
  {
    title: 'Secure Voting',
    description:
      'Encrypted ballot system ensuring that every vote is recorded accurately and cannot be tampered with.',
  },
  {
    title: 'Identity Assurance',
    description:
      'Multi-factor verification binding voter sessions to official institutional credentials.',
  },
  {
    title: 'Integrity & Transparency',
    description:
      'Real-time auditing and verifiable receipts provide full transparency while maintaining privacy.',
  },
  {
    title: 'Confidentiality',
    description:
      'Strict separation of voter identity from ballot content to guarantee absolute voter privacy.',
  },
  {
    title: 'High Availability',
    description:
      'Distributed architecture designed to handle peak loads during critical election windows.',
  },
]

export const candidates: Candidate[] = [
  {
    id: 1,
    name: 'Amina Yusuf',
    faculty: 'Faculty of Physical Sciences',
    department: 'Computer Science',
    level: '400 Level',
    position: 'SUG President',
    manifesto: 'Build a transparent student council with publishable budgets and monthly student town halls.',
    slogan: 'Transparency. Inclusion. Impact.',
    votes: 8420,
  },
  {
    id: 2,
    name: 'David Emmanuel',
    faculty: 'Faculty of Engineering',
    department: 'Electrical Engineering',
    level: '500 Level',
    position: 'SUG President',
    manifesto: 'Improve welfare reporting, transport coordination, and digital feedback channels for all students.',
    slogan: 'Students First, Always.',
    votes: 6215,
  },
  {
    id: 3,
    name: 'Zainab Musa',
    faculty: 'Faculty of Life Sciences',
    department: 'Microbiology',
    level: '400 Level',
    position: 'SUG President',
    manifesto: 'Expand academic support programs, improve inclusivity, and modernize student communication.',
    slogan: 'Voice, Service, Progress.',
    votes: 3771,
  },
]

export const auditEvents: AuditEvent[] = [
  {
    id: 1,
    title: 'Election Window Opened',
    time: '08:00 AM',
    detail: 'Official election committee authorization signed and ballot activated.',
  },
  {
    id: 2,
    title: 'Voter Registry Synchronized',
    time: '08:05 AM',
    detail: 'Student eligibility records successfully synced with the institutional registry.',
  },
  {
    id: 3,
    title: 'Integrity Check Passed',
    time: '10:24 AM',
    detail: 'System-wide consistency check completed; all audit logs verified.',
  },
]

export const faculties = [
  'Faculty of Administration',
  'Faculty of Agriculture',
  'Faculty of Arts',
  'Faculty of Education',
  'Faculty of Engineering',
  'Faculty of Environmental Design',
  'Faculty of Law',
  'Faculty of Life Sciences',
  'Faculty of Physical Sciences',
  'Faculty of Social Sciences',
  'Faculty of Pharmaceutical Sciences',
  'Faculty of Veterinary Medicine',
  'College of Medical Sciences',
]

export const departments = [
  'Accounting',
  'African Languages and Cultures',
  'Agricultural and Bio-Resources Engineering',
  'Agricultural Economics',
  'Agricultural Extension and Rural Sociology',
  'Agronomy',
  'Animal Science',
  'Arabic',
  'Archaeology',
  'Architecture',
  'Arts and Social Science Education',
  'Biochemistry',
  'Biology',
  'Botany',
  'Building',
  'Business Administration',
  'Chemical Engineering',
  'Chemistry',
  'Civil Engineering',
  'Civil Law',
  'Clinical Pharmacy and Pharmacy Practice',
  'Commercial Law',
  'Computer Engineering',
  'Computer Science',
  'Crop Protection',
  'Dental Surgery',
  'Economics',
  'Educational Foundations and Curriculum',
  'Educational Psychology and Counselling',
  'Electrical Engineering',
  'English Language',
  'Fine Arts',
  'French',
  'Geography',
  'Geology',
  'Geomatics',
  'Hausa',
  'History',
  'Human Anatomy',
  'Human Physiology',
  'Industrial Design',
  'International Studies',
  'Islamic/Sharia Law',
  'Library and Information Science',
  'Local Government and Development Studies',
  'Mass Communication',
  'Mathematics',
  'Mechanical Engineering',
  'Medical Laboratory Science',
  'Medicine',
  'Metallurgical and Materials Engineering',
  'Microbiology',
  'Nursing Science',
  'Pharmaceutical and Medicinal Chemistry',
  'Pharmacognosy and Drug Development',
  'Pharmacology and Therapeutics',
  'Pharmacy',
  'Philosophy',
  'Physical and Health Education',
  'Physics',
  'Plant Science',
  'Political Science',
  'Polymer and Textile Engineering',
  'Private Law',
  'Public Administration',
  'Public Law',
  'Quantity Surveying',
  'Radiography',
  'Science Education',
  'Sociology',
  'Soil Science',
  'Statistics',
  'Theatre and Performing Arts',
  'Urban and Regional Planning',
  'Veterinary Anatomy',
  'Veterinary Medicine',
  'Veterinary Microbiology',
  'Veterinary Parasitology and Entomology',
  'Veterinary Pathology',
  'Veterinary Pharmacology and Toxicology',
  'Veterinary Physiology',
  'Veterinary Public Health and Preventive Medicine',
  'Veterinary Surgery and Radiology',
  'Veterinary Theriogenology and Production',
  'Vocational and Technical Education (VTE)',
  'Water Resources and Environmental Engineering',
  'Zoology',
]

export const levels = ['100 Level', '200 Level', '300 Level', '400 Level', '500 Level']

export const demoSignupData: SignupFormData = {
  fullName: 'Amina Yusuf',
  matricNumber: 'U19CS1012',
  schoolEmail: 'amina.yusuf@abu.edu.ng',
  faculty: 'Faculty of Physical Sciences',
  department: 'Computer Science',
  level: '400 Level',
  password: 'Password123!',
  confirmPassword: 'Password123!',
  studentIdImage: 'https://via.placeholder.com/150',
}

export const demoStudentLogin: LoginFormData = {
  matricNumber: 'U19CS1012',
  schoolEmail: 'amina.yusuf@abu.edu.ng',
  password: 'Password123!',
  role: 'student',
}

export const demoAdminLogin: LoginFormData = {
  matricNumber: 'ABU-ADMIN-001',
  schoolEmail: 'elections@abu.edu.ng',
  password: 'AdminSecure123!',
  role: 'admin',
}
