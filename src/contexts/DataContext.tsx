import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { 
  Course, Enrollment, Quiz, QuizAttempt, Progress, 
  Review, Notification, Announcement, Certificate,
  Question, Lesson, Unit
} from '@/types';

interface DataContextType {
  // الكورسات
  courses: Course[];
  getCourseById: (id: string) => Course | undefined;
  getCoursesByGrade: (grade: string) => Course[];
  getFeaturedCourses: () => Course[];
  enrollInCourse: (courseId: string) => Promise<void>;
  
  // الاشتراكات
  enrollments: Enrollment[];
  getEnrollmentByCourseId: (courseId: string) => Enrollment | undefined;
  getStudentEnrollments: (studentId: string) => Enrollment[];
  
  // الاختبارات
  quizzes: Quiz[];
  getQuizById: (id: string) => Quiz | undefined;
  getQuizByLessonId: (lessonId: string) => Quiz | undefined;
  submitQuizAttempt: (attempt: Omit<QuizAttempt, 'id'>) => Promise<QuizAttempt>;
  
  // التقدم
  progress: Progress[];
  updateProgress: (progress: Partial<Progress>) => void;
  getLessonProgress: (lessonId: string) => Progress | undefined;
  
  // المراجعات
  reviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'createdAt' | 'updatedAt'>) => void;
  getCourseReviews: (courseId: string) => Review[];
  
  // الإشعارات
  notifications: Notification[];
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  unreadNotificationsCount: number;
  
  // الإعلانات
  announcements: Announcement[];
  
  // الشهادات
  certificates: Certificate[];
  getUserCertificates: (userId: string) => Certificate[];
  
  // الإحصائيات
  getCourseStats: (courseId: string) => {
    totalStudents: number;
    completionRate: number;
    averageRating: number;
  };
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// بيانات وهمية للكورسات
const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'فيزياء الصف الأول الثانوي - الميكانيكا',
    description: 'شرح شامل لمنهج الفيزياء للصف الأول الثانوي - وحدة الميكانيكا مع تمارين واختبارات تفاعلية',
    shortDescription: 'شرح مبسط للميكانيكا مع تمارين تفاعلية',
    thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=450&fit=crop',
    previewVideo: 'https://example.com/preview1.mp4',
    price: 300,
    discountPrice: 250,
    grade: 'الصف الأول الثانوي',
    subject: 'فيزياء',
    duration: 20,
    lessonsCount: 15,
    enrollmentCount: 1250,
    averageRating: 4.8,
    totalReviews: 156,
    isPublished: true,
    isFeatured: true,
    teacherId: '2',
    units: [
      {
        id: 'u1',
        courseId: '1',
        title: 'الوحدة الأولى: الكميات الفيزيائية والقياس',
        description: 'دراسة الكميات الفيزيائية الأساسية ووحدات القياس',
        order: 1,
        lessons: [
          {
            id: 'l1',
            unitId: 'u1',
            title: 'الدرس الأول: مقدمة في الفيزياء والقياس',
            description: 'تعريف الفيزياء وأهميتها في حياتنا',
            videoUrl: 'https://example.com/video1.mp4',
            duration: 900,
            order: 1,
            isPreview: true,
            resources: [
              { id: 'r1', lessonId: 'l1', title: 'ملخص الدرس', type: 'pdf', url: '#' },
              { id: 'r2', lessonId: 'l1', title: 'عروض تقديمية', type: 'ppt', url: '#' },
            ],
            quiz: {
              id: 'q1',
              lessonId: 'l1',
              title: 'اختبار الدرس الأول',
              description: 'اختبار قصير للتحقق من فهمك',
              timeLimit: 10,
              passingScore: 70,
              maxAttempts: 3,
              questions: [
                {
                  id: 'qu1',
                  quizId: 'q1',
                  type: 'multiple_choice',
                  question: 'ما هي وحدة قياس الطول في النظام الدولي؟',
                  options: ['السنتيمتر', 'المتر', 'الكيلومتر', 'المليمتر'],
                  correctAnswer: 'المتر',
                  explanation: 'المتر هو الوحدة الأساسية لقياس الطول في النظام الدولي',
                  points: 10,
                  order: 1,
                },
                {
                  id: 'qu2',
                  quizId: 'q1',
                  type: 'true_false',
                  question: 'الفيزياء هي علم يدرس الظواهر الطبيعية',
                  correctAnswer: 'true',
                  explanation: 'الفيزياء تدرس المادة والطاقة والتفاعلات بينهما',
                  points: 10,
                  order: 2,
                },
              ],
            },
          },
          {
            id: 'l2',
            unitId: 'u1',
            title: 'الدرس الثاني: الأبعاد والوحدات',
            description: 'فهم الأبعاد الفيزيائية وكيفية التحويل بين الوحدات',
            videoUrl: 'https://example.com/video2.mp4',
            duration: 1200,
            order: 2,
            isPreview: false,
            resources: [
              { id: 'r3', lessonId: 'l2', title: 'جدول التحويلات', type: 'pdf', url: '#' },
            ],
          },
        ],
      },
      {
        id: 'u2',
        courseId: '1',
        title: 'الوحدة الثانية: الحركة في خط مستقيم',
        description: 'دراسة حركة الأجسام في خط مستقيم',
        order: 2,
        lessons: [
          {
            id: 'l3',
            unitId: 'u2',
            title: 'الدرس الثالث: مفاهيم الحركة',
            description: 'السرعة والتسارع والإزاحة',
            videoUrl: 'https://example.com/video3.mp4',
            duration: 1080,
            order: 1,
            isPreview: true,
            resources: [],
          },
        ],
      },
    ],
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
  },
  {
    id: '2',
    title: 'فيزياء الصف الثاني الثانوي - الكهربية والمغناطيسية',
    description: 'شرح شامل لمنهج الفيزياء للصف الثاني الثانوي - وحدة الكهربية والمغناطيسية',
    shortDescription: 'فهم الكهرباء والمغناطيسية بشكل عملي',
    thumbnail: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=800&h=450&fit=crop',
    price: 400,
    grade: 'الصف الثاني الثانوي',
    subject: 'فيزياء',
    duration: 25,
    lessonsCount: 20,
    enrollmentCount: 980,
    averageRating: 4.7,
    totalReviews: 124,
    isPublished: true,
    isFeatured: true,
    teacherId: '2',
    units: [
      {
        id: 'u3',
        courseId: '2',
        title: 'الوحدة الأولى: الشحنة الكهربية والمجال الكهربي',
        description: 'دراسة الشحنات الكهربية وخصائصها',
        order: 1,
        lessons: [
          {
            id: 'l4',
            unitId: 'u3',
            title: 'الدرس الأول: الشحنة الكهربية',
            description: 'تعريف الشحنة الكهربية وقانون كولوم',
            videoUrl: 'https://example.com/video4.mp4',
            duration: 900,
            order: 1,
            isPreview: true,
            resources: [],
          },
        ],
      },
    ],
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
  },
  {
    id: '3',
    title: 'فيزياء الصف الثالث الثانوي - المراجعة الشاملة',
    description: 'مراجعة شاملة لجميع وحدات الفيزياء للصف الثالث الثانوي مع حل امتحانات سابقة',
    shortDescription: 'مراجعة نهائية شاملة للثانوية العامة',
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=450&fit=crop',
    price: 500,
    discountPrice: 450,
    grade: 'الصف الثالث الثانوي',
    subject: 'فيزياء',
    duration: 40,
    lessonsCount: 30,
    enrollmentCount: 2100,
    averageRating: 4.9,
    totalReviews: 289,
    isPublished: true,
    isFeatured: true,
    teacherId: '2',
    units: [],
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
  },
  {
    id: '4',
    title: 'فيزياء الصف الأول الثانوي - الحرارة',
    description: 'شرح وحدة الحرارة والديناميكا الحرارية',
    shortDescription: 'فهم مفاهيم الحرارة والطاقة الحرارية',
    thumbnail: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=800&h=450&fit=crop',
    price: 250,
    grade: 'الصف الأول الثانوي',
    subject: 'فيزياء',
    duration: 15,
    lessonsCount: 10,
    enrollmentCount: 750,
    averageRating: 4.6,
    totalReviews: 89,
    isPublished: true,
    isFeatured: false,
    teacherId: '2',
    units: [],
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
  },
  {
    id: '5',
    title: 'فيزياء الصف الثاني الثانوي - الضوء والبصريات',
    description: 'شرح وحدة الضوء والبصريات مع التجارب العملية',
    shortDescription: 'اكتشف عالم الضوء والعدسات',
    thumbnail: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&h=450&fit=crop',
    price: 350,
    grade: 'الصف الثاني الثانوي',
    subject: 'فيزياء',
    duration: 18,
    lessonsCount: 12,
    enrollmentCount: 620,
    averageRating: 4.5,
    totalReviews: 76,
    isPublished: true,
    isFeatured: false,
    teacherId: '2',
    units: [],
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
  },
];

// بيانات وهمية للاشتراكات
const MOCK_ENROLLMENTS: Enrollment[] = [
  {
    id: 'e1',
    userId: '1',
    courseId: '1',
    enrollmentDate: '2024-01-15',
    completionPercentage: 65,
    lastAccessed: '2024-02-10',
    isCompleted: false,
    certificateIssued: false,
  },
  {
    id: 'e2',
    userId: '1',
    courseId: '3',
    enrollmentDate: '2024-02-01',
    completionPercentage: 30,
    lastAccessed: '2024-02-09',
    isCompleted: false,
    certificateIssued: false,
  },
];

// بيانات وهمية للاختبارات
const MOCK_QUIZ_ATTEMPTS: QuizAttempt[] = [];

// بيانات وهمية للتقدم
const MOCK_PROGRESS: Progress[] = [
  {
    userId: '1',
    courseId: '1',
    lessonId: 'l1',
    completed: true,
    watchedSeconds: 900,
    completedAt: '2024-01-16',
  },
  {
    userId: '1',
    courseId: '1',
    lessonId: 'l2',
    completed: true,
    watchedSeconds: 1200,
    completedAt: '2024-01-18',
  },
];

// بيانات وهمية للمراجعات
const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    userId: '1',
    courseId: '1',
    rating: 5,
    comment: 'شرح رائع ومبسط، أنصح الجميع بالاشتراك',
    createdAt: '2024-01-20',
    updatedAt: '2024-01-20',
  },
];

// بيانات وهمية للإشعارات
const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    userId: '1',
    title: 'تم إضافة درس جديد',
    message: 'تم إضافة درس جديد في كورس الميكانيكا',
    type: 'info',
    read: false,
    link: '/courses/1',
    createdAt: '2024-02-10',
  },
  {
    id: 'n2',
    userId: '1',
    title: 'تهانينا! أكملت الدرس الأول',
    message: 'لقد أكملت الدرس الأول بنجاح، استمر في التقدم',
    type: 'success',
    read: true,
    createdAt: '2024-01-16',
  },
];

// بيانات وهمية للإعلانات
const MOCK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'a1',
    title: 'خصم 20% على جميع الكورسات',
    content: 'بمناسبة بداية الفصل الدراسي الثاني، نقدم خصم 20% على جميع الكورسات لمدة أسبوع',
    type: 'general',
    createdAt: '2024-02-01',
    expiresAt: '2024-02-08',
  },
];

// بيانات وهمية للشهادات
const MOCK_CERTIFICATES: Certificate[] = [];

export function DataProvider({ children }: { children: ReactNode }) {
  const [courses] = useState<Course[]>(MOCK_COURSES);
  const [enrollments, setEnrollments] = useState<Enrollment[]>(MOCK_ENROLLMENTS);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttempt[]>(MOCK_QUIZ_ATTEMPTS);
  const [progress, setProgress] = useState<Progress[]>(MOCK_PROGRESS);
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS);
  const [notifications, setNotifications] = useState<Notification[]>(MOCK_NOTIFICATIONS);
  const [announcements] = useState<Announcement[]>(MOCK_ANNOUNCEMENTS);
  const [certificates] = useState<Certificate[]>(MOCK_CERTIFICATES);

  const getCourseById = (id: string) => courses.find(c => c.id === id);
  
  const getCoursesByGrade = (grade: string) => courses.filter(c => c.grade === grade);
  
  const getFeaturedCourses = () => courses.filter(c => c.isFeatured);

  const enrollInCourse = async (courseId: string) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newEnrollment: Enrollment = {
      id: `e${Date.now()}`,
      userId: '1', // في الواقع الفعلي، نأخذ معرف المستخدم الحالي
      courseId,
      enrollmentDate: new Date().toISOString(),
      completionPercentage: 0,
      isCompleted: false,
      certificateIssued: false,
    };
    setEnrollments([...enrollments, newEnrollment]);
  };

  const getEnrollmentByCourseId = (courseId: string) => 
    enrollments.find(e => e.courseId === courseId);

  const getStudentEnrollments = (studentId: string) => 
    enrollments.filter(e => e.userId === studentId);

  const getQuizById = (id: string) => {
    for (const course of courses) {
      for (const unit of course.units || []) {
        for (const lesson of unit.lessons) {
          if (lesson.quiz?.id === id) return lesson.quiz;
        }
      }
    }
    return undefined;
  };

  const getQuizByLessonId = (lessonId: string) => {
    for (const course of courses) {
      for (const unit of course.units || []) {
        const lesson = unit.lessons.find(l => l.id === lessonId);
        if (lesson?.quiz) return lesson.quiz;
      }
    }
    return undefined;
  };

  const submitQuizAttempt = async (attempt: Omit<QuizAttempt, 'id'>): Promise<QuizAttempt> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    const newAttempt: QuizAttempt = {
      ...attempt,
      id: `qa${Date.now()}`,
    };
    setQuizAttempts([...quizAttempts, newAttempt]);
    return newAttempt;
  };

  const updateProgress = (newProgress: Partial<Progress>) => {
    const existingIndex = progress.findIndex(
      p => p.userId === newProgress.userId && p.lessonId === newProgress.lessonId
    );
    
    if (existingIndex >= 0) {
      const updated = [...progress];
      updated[existingIndex] = { ...updated[existingIndex], ...newProgress };
      setProgress(updated);
    } else {
      setProgress([...progress, newProgress as Progress]);
    }
  };

  const getLessonProgress = (lessonId: string) => 
    progress.find(p => p.lessonId === lessonId);

  const addReview = (review: Omit<Review, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newReview: Review = {
      ...review,
      id: `r${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setReviews([...reviews, newReview]);
  };

  const getCourseReviews = (courseId: string) => 
    reviews.filter(r => r.courseId === courseId);

  const markNotificationAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const unreadNotificationsCount = notifications.filter(n => !n.read).length;

  const getUserCertificates = (userId: string) => 
    certificates.filter(c => c.userId === userId);

  const getCourseStats = (courseId: string) => {
    const courseEnrollments = enrollments.filter(e => e.courseId === courseId);
    const courseReviews = reviews.filter(r => r.courseId === courseId);
    
    return {
      totalStudents: courseEnrollments.length,
      completionRate: courseEnrollments.length > 0
        ? courseEnrollments.reduce((acc, e) => acc + e.completionPercentage, 0) / courseEnrollments.length
        : 0,
      averageRating: courseReviews.length > 0
        ? courseReviews.reduce((acc, r) => acc + r.rating, 0) / courseReviews.length
        : 0,
    };
  };

  return (
    <DataContext.Provider
      value={{
        courses,
        getCourseById,
        getCoursesByGrade,
        getFeaturedCourses,
        enrollInCourse,
        enrollments,
        getEnrollmentByCourseId,
        getStudentEnrollments,
        quizzes: [],
        getQuizById,
        getQuizByLessonId,
        submitQuizAttempt,
        progress,
        updateProgress,
        getLessonProgress,
        reviews,
        addReview,
        getCourseReviews,
        notifications,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        unreadNotificationsCount,
        announcements,
        certificates,
        getUserCertificates,
        getCourseStats,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
