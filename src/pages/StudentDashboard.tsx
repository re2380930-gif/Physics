import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { navigateTo } from '@/router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BookOpen, 
  Clock, 
  TrendingUp, 
  Award,
  Calendar,
  Play,
  CheckCircle,
  Star,
  Bell,
  ChevronLeft,
  Target,
  Flame
} from 'lucide-react';

export function StudentDashboard() {
  const { user } = useAuth();
  const { getStudentEnrollments, notifications, getFeaturedCourses } = useData();
  const enrollments = getStudentEnrollments(user?.id || '');
  const featuredCourses = getFeaturedCourses();
  const [activeTab, setActiveTab] = useState('overview');

  // إحصائيات الطالب
  const stats = {
    totalCourses: enrollments.length,
    completedCourses: enrollments.filter(e => e.isCompleted).length,
    inProgressCourses: enrollments.filter(e => !e.isCompleted && e.completionPercentage > 0).length,
    totalHours: enrollments.reduce((acc, e) => acc + (e.course?.duration || 0), 0),
    averageProgress: enrollments.length > 0 
      ? enrollments.reduce((acc, e) => acc + e.completionPercentage, 0) / enrollments.length 
      : 0,
  };

  // الكورسات قيد التقدم
  const inProgressCourses = enrollments
    .filter(e => !e.isCompleted && e.completionPercentage > 0)
    .slice(0, 3);

  // الكورسات الموصى بها
  const recommendedCourses = featuredCourses
    .filter(c => !enrollments.some(e => e.courseId === c.id))
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                مرحباً، {user?.firstName}! 👋
              </h1>
              <p className="text-gray-600">
                استمر في التعلم وتحقيق أهدافك
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {notifications.filter(n => !n.read).length}
                  </span>
                )}
              </Button>
              <Button variant="outline" onClick={() => {}}>الملف الشخصي</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="bg-white border">
            <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
            <TabsTrigger value="courses">كورساتي</TabsTrigger>
            <TabsTrigger value="progress">تقدمي</TabsTrigger>
            <TabsTrigger value="achievements">إنجازاتي</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">الكورسات المسجل بها</p>
                      <p className="text-3xl font-bold">{stats.totalCourses}</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <BookOpen className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">الكورسات المكتملة</p>
                      <p className="text-3xl font-bold">{stats.completedCourses}</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">ساعات التعلم</p>
                      <p className="text-3xl font-bold">{stats.totalHours}</p>
                    </div>
                    <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                      <Clock className="h-6 w-6 text-yellow-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">متوسط التقدم</p>
                      <p className="text-3xl font-bold">{Math.round(stats.averageProgress)}%</p>
                    </div>
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <TrendingUp className="h-6 w-6 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Continue Learning */}
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Play className="h-5 w-5 text-blue-600" />
                      استمر في التعلم
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    {inProgressCourses.length > 0 ? (
                      <div className="space-y-4">
                        {inProgressCourses.map((enrollment) => (
                          <div 
                            key={enrollment.id} 
                            className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                            onClick={() => navigateTo('learn', { courseId: enrollment.courseId })}
                          >
                            <img 
                              src={enrollment.course?.thumbnail} 
                              alt={enrollment.course?.title}
                              className="w-24 h-16 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <h4 className="font-bold text-gray-900 mb-1">{enrollment.course?.title}</h4>
                              <div className="flex items-center gap-4 text-sm text-gray-600">
                                <span>تم إكمال {enrollment.completionPercentage}%</span>
                                <span>•</span>
                                <span>آخر دخول: {new Date(enrollment.lastAccessed || '').toLocaleDateString('ar-EG')}</span>
                              </div>
                              <Progress value={enrollment.completionPercentage} className="h-2 mt-2" />
                            </div>
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                              استمرار
                            </Button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <BookOpen className="h-8 w-8 text-gray-400" />
                        </div>
                        <p className="text-gray-600 mb-4">ليس لديك كورسات قيد التقدم</p>
                        <Button 
                          className="bg-blue-600 hover:bg-blue-700"
                          onClick={() => navigateTo('courses')}
                        >
                          استكشف الكورسات
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Recommended Courses */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-yellow-500" />
                      كورسات موصى بها
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-4">
                      {recommendedCourses.map((course) => (
                        <div 
                          key={course.id} 
                          className="cursor-pointer"
                          onClick={() => navigateTo('course-detail', { id: course.id })}
                        >
                          <img 
                            src={course.thumbnail} 
                            alt={course.title}
                            className="w-full h-32 object-cover rounded-lg mb-3 hover:opacity-90 transition-opacity"
                          />
                          <h4 className="font-bold text-gray-900 line-clamp-2 hover:text-blue-600 transition-colors">
                            {course.title}
                          </h4>
                          <p className="text-sm text-gray-600">{course.grade}</p>
                          <p className="text-blue-600 font-bold mt-1">
                            {course.discountPrice || course.price} ج.م
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Learning Streak */}
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                        <Flame className="h-6 w-6 text-orange-500" />
                      </div>
                      <div>
                        <p className="text-2xl font-bold">5 أيام</p>
                        <p className="text-sm text-gray-600">سلسلة التعلم المتواصل</p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء'].map((day, i) => (
                        <div 
                          key={day} 
                          className={`flex-1 h-8 rounded ${i < 5 ? 'bg-orange-500' : 'bg-gray-200'}`}
                          title={day}
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Next Goals */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Target className="h-5 w-5 text-blue-600" />
                      أهدافك القادمة
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <div className="flex-1">
                          <p className="font-medium">إكمال الدرس الحالي</p>
                          <p className="text-sm text-gray-600">متبقي 10 دقائق</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <Clock className="h-5 w-5 text-blue-500" />
                        <div className="flex-1">
                          <p className="font-medium">حل اختبار الوحدة</p>
                          <p className="text-sm text-gray-600">غداً</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Recent Notifications */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5 text-blue-600" />
                      آخر الإشعارات
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {notifications.slice(0, 3).map((notification) => (
                        <div 
                          key={notification.id} 
                          className={`p-3 rounded-lg ${notification.read ? 'bg-gray-50' : 'bg-blue-50'}`}
                        >
                          <p className="font-medium text-sm">{notification.title}</p>
                          <p className="text-xs text-gray-600">{notification.message}</p>
                        </div>
                      ))}
                    </div>
                    <Button variant="ghost" className="w-full mt-3">
                      عرض كل الإشعارات
                      <ChevronLeft className="mr-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="courses">
            <Card>
              <CardHeader>
                <CardTitle>جميع كورساتي</CardTitle>
              </CardHeader>
              <CardContent>
                {enrollments.length > 0 ? (
                  <div className="space-y-4">
                    {enrollments.map((enrollment) => (
                      <div 
                        key={enrollment.id} 
                        className="flex items-center gap-4 p-4 border rounded-lg cursor-pointer hover:bg-gray-50"
                        onClick={() => navigateTo('learn', { courseId: enrollment.courseId })}
                      >
                        <img 
                          src={enrollment.course?.thumbnail} 
                          alt={enrollment.course?.title}
                          className="w-32 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-gray-900">{enrollment.course?.title}</h4>
                            {enrollment.isCompleted && (
                              <Badge className="bg-green-500 text-white">
                                <CheckCircle className="h-3 w-3 ml-1" />
                                مكتمل
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{enrollment.course?.grade}</p>
                          <div className="flex items-center gap-4">
                            <Progress value={enrollment.completionPercentage} className="w-32 h-2" />
                            <span className="text-sm text-gray-600">{enrollment.completionPercentage}%</span>
                          </div>
                        </div>
                        <Button className="bg-blue-600 hover:bg-blue-700">
                          {enrollment.isCompleted ? 'مراجعة' : 'استمرار'}
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <BookOpen className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-600 mb-4">لم تشترك في أي كورس بعد</p>
                    <Button 
                      className="bg-blue-600 hover:bg-blue-700"
                      onClick={() => navigateTo('courses')}
                    >
                      استكشف الكورسات
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="progress">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>تقدمك الشهري</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-end justify-around">
                    {['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'].map((month, i) => (
                      <div key={month} className="flex flex-col items-center gap-2">
                        <div 
                          className="w-12 bg-blue-600 rounded-t"
                          style={{ height: `${[30, 45, 60, 55, 70, 85][i]}%` }}
                        />
                        <span className="text-sm text-gray-600">{month}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>إنجازاتك</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-yellow-50 rounded-lg">
                      <Award className="h-10 w-10 text-yellow-500" />
                      <div>
                        <p className="font-bold">الطالب المجتهد</p>
                        <p className="text-sm text-gray-600">أكملت 5 دروس في يوم واحد</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg">
                      <Star className="h-10 w-10 text-blue-500" />
                      <div>
                        <p className="font-bold">النجم الصاعد</p>
                        <p className="text-sm text-gray-600">حصلت على 90% في اختبار</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 p-4 bg-green-50 rounded-lg">
                      <Calendar className="h-10 w-10 text-green-500" />
                      <div>
                        <p className="font-bold">المتواصل</p>
                        <p className="text-sm text-gray-600">تعلمت لمدة 7 أيام متتالية</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="achievements">
            <Card>
              <CardHeader>
                <CardTitle>شهاداتي</CardTitle>
              </CardHeader>
              <CardContent>
                {enrollments.filter(e => e.certificateIssued).length > 0 ? (
                  <div className="grid md:grid-cols-2 gap-4">
                    {enrollments.filter(e => e.certificateIssued).map((enrollment) => (
                      <div key={enrollment.id} className="border rounded-lg p-4">
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center">
                            <Award className="h-8 w-8 text-yellow-600" />
                          </div>
                          <div>
                            <h4 className="font-bold">شهادة إتمام</h4>
                            <p className="text-gray-600">{enrollment.course?.title}</p>
                            <p className="text-sm text-gray-500">
                              {new Date(enrollment.completedAt || '').toLocaleDateString('ar-EG')}
                            </p>
                          </div>
                        </div>
                        <div className="mt-4 flex gap-2">
                          <Button variant="outline" size="sm" className="flex-1">
                            عرض
                          </Button>
                          <Button size="sm" className="flex-1 bg-blue-600 hover:bg-blue-700">
                            تحميل
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Award className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-600 mb-4">لم تحصل على أي شهادات بعد</p>
                    <p className="text-sm text-gray-500">أكمل كورساتك للحصول على شهادات معتمدة</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
