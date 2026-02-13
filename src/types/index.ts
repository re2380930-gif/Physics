// أنواع البيانات الأساسية للمنصة التعليمية

export type UserRole = 'student' | 'teacher' | 'admin';

export interface User {
  id: string;
  firstName: string;
  secondName: string;
  thirdName?: string;
  lastName: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: UserRole;
  grade?: string;
  governorate?: string;
  parentName?: string;
  parentPhone?: string;
  isActive: boolean;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  thumbnail: string;
  previewVideo?: string;
  price: number;
  discountPrice?: number;
  discountExpiry?: string;
  grade: string;
  subject: string;
  duration: number;
  lessonsCount: number;
  enrollmentCount: number;
  averageRating: number;
  totalReviews: number;
  isPublished: boolean;
  isFeatured: boolean;
  teacherId: string;
  teacher?: User;
  units: Unit[];
  createdAt: string;
  updatedAt: string;
}

export interface Unit {
  id: string;
  courseId: string;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  unitId: string;
  title: string;
  description: string;
  videoUrl: string;
  duration: number;
  order: number;
  isPreview: boolean;
  resources: Resource[];
  quiz?: Quiz;
}

export interface Resource {
  id: string;
  lessonId: string;
  title: string;
  type: 'pdf' | 'ppt' | 'doc' | 'image';
  url: string;
}

export interface Quiz {
  id: string;
  lessonId: string;
  title: string;
  description: string;
  timeLimit?: number;
  passingScore: number;
  maxAttempts: number;
  questions: Question[];
}

export interface Question {
  id: string;
  quizId: string;
  type: 'multiple_choice' | 'true_false' | 'essay' | 'matching';
  question: string;
  options?: string[];
  correctAnswer?: string | string[];
  explanation?: string;
  points: number;
  order: number;
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  course?: Course;
  enrollmentDate: string;
  completionPercentage: number;
  lastAccessed?: string;
  isCompleted: boolean;
  completedAt?: string;
  certificateIssued: boolean;
  certificateUrl?: string;
  payment?: Payment;
}

export interface Payment {
  id: string;
  userId: string;
  courseId: string;
  amount: number;
  currency: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  method: 'credit_card' | 'fawry' | 'wallet' | 'bank_transfer';
  transactionId?: string;
  paidAt?: string;
  refundedAt?: string;
}

export interface QuizAttempt {
  id: string;
  userId: string;
  quizId: string;
  answers: Record<string, string | string[]>;
  score: number;
  maxScore: number;
  percentage: number;
  passed: boolean;
  startedAt: string;
  submittedAt?: string;
  timeSpent: number;
}

export interface Progress {
  userId: string;
  courseId: string;
  lessonId: string;
  completed: boolean;
  watchedSeconds: number;
  completedAt?: string;
}

export interface Review {
  id: string;
  userId: string;
  courseId: string;
  user?: User;
  rating: number;
  comment: string;
  createdAt: string;
  updatedAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: 'general' | 'course' | 'system';
  targetAudience?: string[];
  createdAt: string;
  expiresAt?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  link?: string;
  createdAt: string;
}

export interface SupportTicket {
  id: string;
  userId: string;
  subject: string;
  message: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  category: string;
  replies: TicketReply[];
  createdAt: string;
  updatedAt: string;
}

export interface TicketReply {
  id: string;
  ticketId: string;
  userId: string;
  message: string;
  isStaff: boolean;
  createdAt: string;
}

export interface Analytics {
  totalUsers: number;
  totalCourses: number;
  totalEnrollments: number;
  totalRevenue: number;
  monthlyRevenue: number;
  activeUsers: number;
  completionRate: number;
  averageRating: number;
}

export interface StudyPlan {
  id: string;
  userId: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  items: StudyPlanItem[];
  createdAt: string;
}

export interface StudyPlanItem {
  id: string;
  planId: string;
  lessonId: string;
  scheduledDate: string;
  completed: boolean;
  completedAt?: string;
}

export interface Certificate {
  id: string;
  userId: string;
  courseId: string;
  certificateNumber: string;
  issuedAt: string;
  pdfUrl: string;
}

export interface LiveSession {
  id: string;
  courseId: string;
  title: string;
  description: string;
  scheduledAt: string;
  duration: number;
  meetingUrl?: string;
  recordingUrl?: string;
  attendees: string[];
  maxAttendees: number;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  attachments?: string[];
  read: boolean;
  createdAt: string;
}

export interface ForumTopic {
  id: string;
  courseId: string;
  userId: string;
  title: string;
  content: string;
  replies: ForumReply[];
  views: number;
  isPinned: boolean;
  isLocked: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ForumReply {
  id: string;
  topicId: string;
  userId: string;
  content: string;
  likes: number;
  createdAt: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  criteria: string;
  points: number;
}

export interface UserBadge {
  id: string;
  userId: string;
  badgeId: string;
  badge: Badge;
  earnedAt: string;
}

export interface LeaderboardEntry {
  userId: string;
  user: User;
  points: number;
  rank: number;
  coursesCompleted: number;
  quizzesPassed: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  billingPeriod: 'monthly' | 'yearly';
  features: string[];
  coursesIncluded?: number;
  isPopular?: boolean;
}

export interface PromoCode {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  maxUses: number;
  usedCount: number;
  validFrom: string;
  validUntil: string;
  applicableCourses?: string[];
}
