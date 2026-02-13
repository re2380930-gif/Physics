import { useState } from 'react';
import { useParams } from '@/router';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { navigateTo } from '@/router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { 
  BookOpen, 
  Star, 
  Clock, 
  Users, 
  CheckCircle,
  Play,
  FileText,
  Lock,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export function CourseDetail() {
  const params = useParams();
  const id = params?.id || '';
  const { isAuthenticated } = useAuth();
  const { getCourseById, getEnrollmentByCourseId, enrollInCourse } = useData();
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [expandedUnits, setExpandedUnits] = useState<string[]>([]);

  const course = getCourseById(id);
  const enrollment = getEnrollmentByCourseId(id);
  const isEnrolled = !!enrollment;

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">الكورس غير موجود</h1>
          <p className="text-gray-600 mb-4">عذراً، لم نتمكن من العثور على الكورس المطلوب</p>
          <Button onClick={() => navigateTo('courses')}>العودة للكورسات</Button>
        </div>
      </div>
    );
  }

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      navigateTo('login');
      return;
    }

    setIsEnrolling(true);
    try {
      await enrollInCourse(course.id);
      navigateTo('learn', { courseId: course.id });
    } catch (error) {
      console.error('Enrollment failed:', error);
    } finally {
      setIsEnrolling(false);
    }
  };

  const toggleUnit = (unitId: string) => {
    setExpandedUnits(prev => 
      prev.includes(unitId) 
        ? prev.filter(id => id !== unitId)
        : [...prev, unitId]
    );
  };

  const totalLessons = course.units?.reduce((acc, unit) => acc + unit.lessons.length, 0) || 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-800 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Course Info */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center gap-2 text-blue-100">
                <button onClick={() => navigateTo('courses')} className="hover:text-white transition-colors">الكورسات</button>
                <ChevronLeft className="h-4 w-4" />
                <span>{course.grade}</span>
                <ChevronLeft className="h-4 w-4" />
                <span>{course.subject}</span>
              </div>

              <h1 className="text-3xl lg:text-4xl font-bold">{course.title}</h1>
              <p className="text-xl text-blue-100">{course.description}</p>

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-1">
                  <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  <span className="font-bold">{course.averageRating}</span>
                  <span className="text-blue-100">({course.totalReviews} تقييم)</span>
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-5 w-5" />
                  <span>{course.enrollmentCount} طالب</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-5 w-5" />
                  <span>{course.duration} ساعة</span>
                </div>
                <div className="flex items-center gap-1">
                  <BookOpen className="h-5 w-5" />
                  <span>{totalLessons} درس</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <img 
                  src={course.teacher?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${course.teacherId}`}
                  alt={course.teacher?.firstName}
                  className="w-12 h-12 rounded-full border-2 border-white"
                />
                <div>
                  <p className="text-sm text-blue-100">المدرس</p>
                  <p className="font-bold">{course.teacher?.firstName} {course.teacher?.lastName}</p>
                </div>
              </div>
            </div>

            {/* Enrollment Card */}
            <div className="lg:col-span-1">
              <Card className="border-0 shadow-xl">
                <CardContent className="p-6">
                  {isEnrolled ? (
                    <div className="space-y-4">
                      <div className="text-center">
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                          <CheckCircle className="h-8 w-8 text-green-600" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900">أنت مسجل في هذا الكورس</h3>
                        <p className="text-gray-600">تم إكمال {enrollment?.completionPercentage || 0}%</p>
                      </div>
                      <Progress value={enrollment?.completionPercentage || 0} className="h-2" />
                      <Button 
                        className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-lg"
                        onClick={() => navigateTo('learn', { courseId: course.id })}
                      >
                        <Play className="ml-2 h-5 w-5" />
                        {enrollment?.completionPercentage && enrollment.completionPercentage > 0 
                          ? 'استمرار التعلم' 
                          : 'ابدأ الكورس'}
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="text-center">
                        {course.discountPrice ? (
                          <>
                            <p className="text-4xl font-bold text-blue-600">{course.discountPrice} ج.م</p>
                            <p className="text-xl text-gray-400 line-through">{course.price} ج.م</p>
                            <Badge className="mt-2 bg-red-500 text-white">
                              وفّر {course.price - course.discountPrice} ج.م
                            </Badge>
                          </>
                        ) : (
                          <p className="text-4xl font-bold text-blue-600">{course.price} ج.م</p>
                        )}
                      </div>

                      <Button 
                        className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-lg"
                        onClick={handleEnroll}
                        disabled={isEnrolling}
                      >
                        {isEnrolling ? 'جاري التسجيل...' : 'سجل الآن'}
                      </Button>

                      <Button 
                        variant="outline" 
                        className="w-full h-12"
                        onClick={() => setShowPreview(true)}
                      >
                        <Play className="ml-2 h-5 w-5" />
                        شاهد معاينة مجانية
                      </Button>

                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>ضمان استرداد الأموال لمدة 7 أيام</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>وصول كامل مدى الحياة</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          <span>شهادة إتمام معتمدة</span>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Course Content */}
      <div className="container mx-auto px-4 py-12">
        <Tabs defaultValue="curriculum" className="space-y-8">
          <TabsList className="bg-white border">
            <TabsTrigger value="curriculum">محتوى الكورس</TabsTrigger>
            <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
            <TabsTrigger value="reviews">التقييمات</TabsTrigger>
            <TabsTrigger value="instructor">عن المدرس</TabsTrigger>
          </TabsList>

          <TabsContent value="curriculum" className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">محتوى الكورس</h2>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span>{course.units?.length || 0} وحدات</span>
                  <span>{totalLessons} درس</span>
                  <span>{course.duration} ساعة</span>
                </div>
              </div>

              <div className="space-y-4">
                {course.units?.map((unit, unitIndex) => (
                  <div key={unit.id} className="border rounded-lg overflow-hidden">
                    <button
                      onClick={() => toggleUnit(unit.id)}
                      className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                          {unitIndex + 1}
                        </div>
                        <div className="text-right">
                          <h3 className="font-bold text-gray-900">{unit.title}</h3>
                          <p className="text-sm text-gray-600">{unit.lessons.length} درس</p>
                        </div>
                      </div>
                      {expandedUnits.includes(unit.id) ? (
                        <ChevronUp className="h-5 w-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-400" />
                      )}
                    </button>

                    {expandedUnits.includes(unit.id) && (
                      <div className="divide-y">
                        {unit.lessons.map((lesson) => (
                          <div 
                            key={lesson.id} 
                            className="flex items-center justify-between p-4 hover:bg-gray-50"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                                {lesson.isPreview || isEnrolled ? (
                                  <Play className="h-4 w-4 text-blue-600" />
                                ) : (
                                  <Lock className="h-4 w-4 text-gray-400" />
                                )}
                              </div>
                              <div>
                                <p className="font-medium text-gray-900">{lesson.title}</p>
                                <div className="flex items-center gap-3 text-sm text-gray-500">
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {Math.floor(lesson.duration / 60)}:{(lesson.duration % 60).toString().padStart(2, '0')}
                                  </span>
                                  {lesson.resources.length > 0 && (
                                    <span className="flex items-center gap-1">
                                      <FileText className="h-3 w-3" />
                                      {lesson.resources.length} مرفق
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                            {lesson.isPreview && !isEnrolled && (
                              <Badge variant="outline" className="text-blue-600 border-blue-600">
                                معاينة مجانية
                              </Badge>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="overview">
            <Card>
              <CardContent className="p-6">
                <h2 className="text-2xl font-bold mb-4">عن هذا الكورس</h2>
                <p className="text-gray-700 leading-relaxed mb-6">{course.description}</p>
                
                <h3 className="text-xl font-bold mb-4">ماذا ستتعلم</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    'فهم المفاهيم الأساسية في الفيزياء',
                    'حل المسائل الفيزيائية بثقة',
                    'التحضير الجيد للامتحانات',
                    'تطبيق المعرفة على مواقف حقيقية',
                    'تطوير التفكير النقدي والتحليلي',
                    'الاستعداد للمراحل الدراسية المتقدمة',
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>

                <Separator className="my-6" />

                <h3 className="text-xl font-bold mb-4">المتطلبات</h3>
                <ul className="space-y-2 text-gray-700">
                  <li>• معرفة أساسية بالرياضيات</li>
                  <li>• جهاز كمبيوتر أو هاتف ذكي</li>
                  <li>• اتصال بالإنترنت</li>
                  <li>• الرغبة في التعلم والتقدم</li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-8 mb-8">
                  <div className="text-center">
                    <p className="text-5xl font-bold text-gray-900">{course.averageRating}</p>
                    <div className="flex items-center justify-center gap-1 my-2">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={`h-5 w-5 ${i < Math.floor(course.averageRating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                        />
                      ))}
                    </div>
                    <p className="text-gray-600">{course.totalReviews} تقييم</p>
                  </div>
                  <div className="flex-1 space-y-2">
                    {[5, 4, 3, 2, 1].map((rating) => (
                      <div key={rating} className="flex items-center gap-3">
                        <span className="text-sm text-gray-600 w-8">{rating} نجوم</span>
                        <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-yellow-400 rounded-full"
                            style={{ width: `${Math.random() * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="instructor">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-6">
                  <img 
                    src={course.teacher?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${course.teacherId}`}
                    alt={course.teacher?.firstName}
                    className="w-24 h-24 rounded-full"
                  />
                  <div>
                    <h2 className="text-2xl font-bold mb-2">
                      {course.teacher?.firstName} {course.teacher?.lastName}
                    </h2>
                    <p className="text-blue-600 mb-4">معلم الفيزياء</p>
                    <div className="flex items-center gap-6 text-sm text-gray-600 mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                        <span>4.9 تقييم</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>2,500+ طالب</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-4 w-4" />
                        <span>15 كورس</span>
                      </div>
                    </div>
                    <p className="text-gray-700 leading-relaxed">
                      معلم متخصص في الفيزياء مع خبرة أكثر من 10 سنوات في التدريس. 
                      حاصل على ماجستير في الفيزياء من جامعة القاهرة. 
                      أسعى دائماً لتبسيط المفاهيم الفيزيائية Complexة وجعلها مفهومة للجميع.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Preview Dialog */}
      <Dialog open={showPreview} onOpenChange={setShowPreview}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>معاينة الكورس</DialogTitle>
            <DialogDescription>
              شاهد هذا الدرس المجاني لتتعرف على أسلوب الشرح
            </DialogDescription>
          </DialogHeader>
          <div className="aspect-video bg-black rounded-lg flex items-center justify-center">
            <div className="text-center text-white">
              <Play className="h-16 w-16 mx-auto mb-4 opacity-50" />
              <p>مشغل الفيديو</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
