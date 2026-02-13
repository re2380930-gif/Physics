import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { navigateTo } from '@/router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  BookOpen, 
  Users, 
  Star, 
  DollarSign,
  Plus,
  Edit,
  Eye,
  MessageSquare,
  Play,
  FileText,
  MoreVertical
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function TeacherDashboard() {
  const { user } = useAuth();
  const { courses } = useData();
  const [activeTab, setActiveTab] = useState('overview');

  // كورسات المعلم
  const teacherCourses = courses.filter(c => c.teacherId === user?.id);

  // إحصائيات المعلم
  const stats = {
    totalCourses: teacherCourses.length,
    totalStudents: teacherCourses.reduce((acc, c) => acc + c.enrollmentCount, 0),
    totalRevenue: teacherCourses.reduce((acc, c) => acc + (c.price * c.enrollmentCount), 0),
    averageRating: teacherCourses.length > 0
      ? teacherCourses.reduce((acc, c) => acc + c.averageRating, 0) / teacherCourses.length
      : 0,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                لوحة تحكم المعلم
              </h1>
              <p className="text-gray-600">
                مرحباً، {user?.firstName}! إليك ملخص نشاطك
              </p>
            </div>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="ml-2 h-4 w-4" />
              إنشاء كورس جديد
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="bg-white border">
            <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
            <TabsTrigger value="courses">كورساتي</TabsTrigger>
            <TabsTrigger value="students">طلابي</TabsTrigger>
            <TabsTrigger value="analytics">التحليلات</TabsTrigger>
            <TabsTrigger value="earnings">الإيرادات</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">الكورسات</p>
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
                      <p className="text-sm text-gray-600 mb-1">الطلاب</p>
                      <p className="text-3xl font-bold">{stats.totalStudents}</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <Users className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">التقييم</p>
                      <p className="text-3xl font-bold">{stats.averageRating.toFixed(1)}</p>
                    </div>
                    <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                      <Star className="h-6 w-6 text-yellow-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">الإيرادات</p>
                      <p className="text-3xl font-bold">{stats.totalRevenue.toLocaleString()}</p>
                    </div>
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <DollarSign className="h-6 w-6 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {/* Recent Courses */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>أحدث الكورسات</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {teacherCourses.length > 0 ? (
                      <div className="space-y-4">
                        {teacherCourses.slice(0, 3).map((course) => (
                          <div 
                            key={course.id} 
                            className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg"
                          >
                            <img 
                              src={course.thumbnail} 
                              alt={course.title}
                              className="w-24 h-16 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <h4 className="font-bold text-gray-900 mb-1">{course.title}</h4>
                              <div className="flex items-center gap-4 text-sm text-gray-600">
                                <span>{course.enrollmentCount} طالب</span>
                                <span>•</span>
                                <span>{course.averageRating} تقييم</span>
                                <span>•</span>
                                <span>{course.price} ج.م</span>
                              </div>
                            </div>
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Eye className="ml-2 h-4 w-4" />
                                  عرض
                                </DropdownMenuItem>
                                <DropdownMenuItem>
                                  <Edit className="ml-2 h-4 w-4" />
                                  تعديل
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <BookOpen className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                        <p className="text-gray-600 mb-4">لم تنشئ أي كورس بعد</p>
                        <Button className="bg-blue-600 hover:bg-blue-700">
                          <Plus className="ml-2 h-4 w-4" />
                          إنشاء كورس جديد
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>إجراءات سريعة</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <Button variant="outline" className="w-full justify-start">
                        <Plus className="ml-2 h-4 w-4" />
                        إنشاء كورس جديد
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <Play className="ml-2 h-4 w-4" />
                        رفع محتوى
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <FileText className="ml-2 h-4 w-4" />
                        إنشاء اختبار
                      </Button>
                      <Button variant="outline" className="w-full justify-start">
                        <MessageSquare className="ml-2 h-4 w-4" />
                        الرسائل
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Performance */}
                <Card>
                  <CardHeader>
                    <CardTitle>أداؤك هذا الشهر</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600">الطلاب الجدد</span>
                          <span className="font-bold">+45</span>
                        </div>
                        <Progress value={75} className="h-2" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600">الإيرادات</span>
                          <span className="font-bold">+12%</span>
                        </div>
                        <Progress value={60} className="h-2" />
                      </div>
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600">التقييم</span>
                          <span className="font-bold">4.8</span>
                        </div>
                        <Progress value={96} className="h-2" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="courses">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>جميع كورساتي</CardTitle>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="ml-2 h-4 w-4" />
                  كورس جديد
                </Button>
              </CardHeader>
              <CardContent>
                {teacherCourses.length > 0 ? (
                  <div className="space-y-4">
                    {teacherCourses.map((course) => (
                      <div 
                        key={course.id} 
                        className="flex items-center gap-4 p-4 border rounded-lg"
                      >
                        <img 
                          src={course.thumbnail} 
                          alt={course.title}
                          className="w-32 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-bold text-gray-900">{course.title}</h4>
                            <Badge variant={course.isPublished ? 'default' : 'secondary'}>
                              {course.isPublished ? 'منشور' : 'مسودة'}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{course.grade}</p>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              {course.enrollmentCount}
                            </span>
                            <span className="flex items-center gap-1">
                              <Star className="h-4 w-4" />
                              {course.averageRating}
                            </span>
                            <span className="flex items-center gap-1">
                              <BookOpen className="h-4 w-4" />
                              {course.lessonsCount} درس
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="ml-2 h-4 w-4" />
                            عرض
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="ml-2 h-4 w-4" />
                            تعديل
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <BookOpen className="h-16 w-16 mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-600 mb-4">لم تنشئ أي كورس بعد</p>
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="ml-2 h-4 w-4" />
                      إنشاء كورس جديد
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="students">
            <Card>
              <CardHeader>
                <CardTitle>طلابي</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {teacherCourses.flatMap(c => 
                    Array(Math.min(c.enrollmentCount, 5)).fill(null).map((_, i) => (
                      <div key={`${c.id}-${i}`} className="flex items-center gap-4 p-4 border rounded-lg">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <Users className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold">طالب {i + 1}</p>
                          <p className="text-sm text-gray-600">{c.title}</p>
                        </div>
                        <div className="text-sm text-gray-600">
                          <Progress value={Math.random() * 100} className="w-24 h-2" />
                        </div>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="ml-2 h-4 w-4" />
                          رسالة
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>إحصائيات المشاهدات</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-end justify-around">
                    {['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'].map((day, i) => (
                      <div key={day} className="flex flex-col items-center gap-2">
                        <div 
                          className="w-10 bg-blue-600 rounded-t"
                          style={{ height: `${[40, 65, 80, 55, 90, 70, 45][i]}%` }}
                        />
                        <span className="text-sm text-gray-600">{day}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>توزيع الطلاب حسب الصف</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {['الصف الأول الثانوي', 'الصف الثاني الثانوي', 'الصف الثالث الثانوي'].map((grade, i) => (
                      <div key={grade}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm text-gray-600">{grade}</span>
                          <span className="font-bold">{[35, 40, 25][i]}%</span>
                        </div>
                        <Progress value={[35, 40, 25][i]} className="h-3" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="earnings">
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>إجمالي الإيرادات</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-blue-600">{stats.totalRevenue.toLocaleString()} ج.م</p>
                  <p className="text-sm text-gray-600 mt-2">+15% عن الشهر الماضي</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>إيرادات هذا الشهر</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-green-600">12,500 ج.م</p>
                  <p className="text-sm text-gray-600 mt-2">+8% عن الشهر الماضي</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>العمولة</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold text-purple-600">2,500 ج.م</p>
                  <p className="text-sm text-gray-600 mt-2">20% من الإيرادات</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
