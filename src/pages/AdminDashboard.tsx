import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { 
  Users, 
  BookOpen, 
  TrendingUp, 
  DollarSign,
  UserCheck,
  MessageSquare,
  Settings,
  Search,
  Ban,
  CheckCircle,
  MoreVertical,
  AlertTriangle,
  Eye
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

export function AdminDashboard() {
  const { user } = useAuth();
  const { courses } = useData();
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');

  // إحصائيات المنصة
  const stats = {
    totalUsers: 5240,
    totalCourses: courses.length,
    totalEnrollments: courses.reduce((acc, c) => acc + c.enrollmentCount, 0),
    totalRevenue: 850000,
    activeUsers: 3200,
    pendingApprovals: 5,
    supportTickets: 12,
  };

  // بيانات وهمية للمستخدمين
  const users = [
    { id: '1', name: 'أحمد محمد', email: 'ahmed@example.com', role: 'student', status: 'active', joined: '2024-01-15' },
    { id: '2', name: 'محمود حسن', email: 'mahmoud@example.com', role: 'teacher', status: 'active', joined: '2024-01-10' },
    { id: '3', name: 'سارة علي', email: 'sara@example.com', role: 'student', status: 'inactive', joined: '2024-02-01' },
    { id: '4', name: 'فاطمة أحمد', email: 'fatima@example.com', role: 'teacher', status: 'pending', joined: '2024-02-05' },
    { id: '5', name: 'عبدالله محمود', email: 'abdullah@example.com', role: 'student', status: 'active', joined: '2024-01-20' },
  ];

  const filteredUsers = users.filter(u => 
    u.name.includes(searchQuery) || u.email.includes(searchQuery)
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                لوحة تحكم الإدارة
              </h1>
              <p className="text-gray-600">
                مرحباً، {user?.firstName}! إليك ملخص المنصة
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline">
                <Settings className="ml-2 h-4 w-4" />
                الإعدادات
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
          <TabsList className="bg-white border">
            <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
            <TabsTrigger value="users">المستخدمين</TabsTrigger>
            <TabsTrigger value="courses">الكورسات</TabsTrigger>
            <TabsTrigger value="analytics">التحليلات</TabsTrigger>
            <TabsTrigger value="support">الدعم الفني</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">إجمالي المستخدمين</p>
                      <p className="text-3xl font-bold">{stats.totalUsers.toLocaleString()}</p>
                    </div>
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-sm">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <span className="text-green-500">+12%</span>
                    <span className="text-gray-500">هذا الشهر</span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">الكورسات</p>
                      <p className="text-3xl font-bold">{stats.totalCourses}</p>
                    </div>
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <BookOpen className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    <span className="text-green-500">{courses.filter(c => c.isPublished).length}</span>
                    <span className="text-gray-500">منشور</span>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">الاشتراكات</p>
                      <p className="text-3xl font-bold">{stats.totalEnrollments.toLocaleString()}</p>
                    </div>
                    <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                      <UserCheck className="h-6 w-6 text-yellow-600" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-2 text-sm">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <span className="text-green-500">+8%</span>
                    <span className="text-gray-500">هذا الشهر</span>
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
                  <div className="mt-4 flex items-center gap-2 text-sm">
                    <TrendingUp className="h-4 w-4 text-green-500" />
                    <span className="text-green-500">+15%</span>
                    <span className="text-gray-500">هذا الشهر</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Alerts */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-yellow-200 bg-yellow-50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="h-8 w-8 text-yellow-600" />
                    <div>
                      <p className="font-bold text-yellow-900">طلبات معلقة</p>
                      <p className="text-sm text-yellow-700">
                        لديك {stats.pendingApprovals} طلبات انضمام معلقة كمعلم
                      </p>
                    </div>
                    <Button variant="outline" size="sm" className="mr-auto">
                      مراجعة
                    </Button>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-red-200 bg-red-50">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <MessageSquare className="h-8 w-8 text-red-600" />
                    <div>
                      <p className="font-bold text-red-900">تذاكر الدعم</p>
                      <p className="text-sm text-red-700">
                        لديك {stats.supportTickets} تذكرة دعم فني مفتوحة
                      </p>
                    </div>
                    <Button variant="outline" size="sm" className="mr-auto">
                      مراجعة
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Recent Users */}
              <Card>
                <CardHeader>
                  <CardTitle>أحدث المستخدمين</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {users.slice(0, 5).map((user) => (
                      <div 
                        key={user.id} 
                        className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Users className="h-5 w-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-sm">{user.name}</p>
                          <p className="text-xs text-gray-600">{user.email}</p>
                        </div>
                        <Badge variant={user.status === 'active' ? 'default' : 'secondary'}>
                          {user.status === 'active' ? 'نشط' : user.status === 'pending' ? 'معلق' : 'غير نشط'}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Top Courses */}
              <Card>
                <CardHeader>
                  <CardTitle>أفضل الكورسات</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {courses
                      .sort((a, b) => b.enrollmentCount - a.enrollmentCount)
                      .slice(0, 5)
                      .map((course, index) => (
                        <div 
                          key={course.id} 
                          className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg"
                        >
                          <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center font-bold text-yellow-700">
                            {index + 1}
                          </div>
                          <img 
                            src={course.thumbnail} 
                            alt={course.title}
                            className="w-16 h-10 object-cover rounded"
                          />
                          <div className="flex-1">
                            <p className="font-bold text-sm line-clamp-1">{course.title}</p>
                            <p className="text-xs text-gray-600">{course.enrollmentCount} طالب</p>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>إدارة المستخدمين</CardTitle>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                    <Input
                      type="search"
                      placeholder="بحث..."
                      className="pr-10 w-64"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Button className="bg-blue-600 hover:bg-blue-700">
                    <Users className="ml-2 h-4 w-4" />
                    إضافة مستخدم
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>المستخدم</TableHead>
                      <TableHead>الدور</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>تاريخ الانضمام</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{user.name}</p>
                            <p className="text-sm text-gray-600">{user.email}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">
                            {user.role === 'student' ? 'طالب' : user.role === 'teacher' ? 'معلم' : 'مشرف'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={user.status === 'active' ? 'default' : user.status === 'pending' ? 'secondary' : 'destructive'}
                          >
                            {user.status === 'active' ? 'نشط' : user.status === 'pending' ? 'معلق' : 'محظور'}
                          </Badge>
                        </TableCell>
                        <TableCell>{new Date(user.joined).toLocaleDateString('ar-EG')}</TableCell>
                        <TableCell>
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
                                <CheckCircle className="ml-2 h-4 w-4" />
                                تفعيل
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">
                                <Ban className="ml-2 h-4 w-4" />
                                حظر
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="courses">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>إدارة الكورسات</CardTitle>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <BookOpen className="ml-2 h-4 w-4" />
                  إضافة كورس
                </Button>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>الكورس</TableHead>
                      <TableHead>المدرس</TableHead>
                      <TableHead>الطلاب</TableHead>
                      <TableHead>الحالة</TableHead>
                      <TableHead>الإجراءات</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {courses.map((course) => (
                      <TableRow key={course.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <img 
                              src={course.thumbnail} 
                              alt={course.title}
                              className="w-12 h-8 object-cover rounded"
                            />
                            <div>
                              <p className="font-medium line-clamp-1">{course.title}</p>
                              <p className="text-sm text-gray-600">{course.grade}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>د. محمود حسن</TableCell>
                        <TableCell>{course.enrollmentCount}</TableCell>
                        <TableCell>
                          <Badge variant={course.isPublished ? 'default' : 'secondary'}>
                            {course.isPublished ? 'منشور' : 'مسودة'}
                          </Badge>
                        </TableCell>
                        <TableCell>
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
                                <CheckCircle className="ml-2 h-4 w-4" />
                                نشر
                              </DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">
                                <Ban className="ml-2 h-4 w-4" />
                                إخفاء
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>نمو المستخدمين</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-end justify-around">
                    {['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'].map((month, i) => (
                      <div key={month} className="flex flex-col items-center gap-2">
                        <div 
                          className="w-12 bg-blue-600 rounded-t"
                          style={{ height: `${[20, 35, 50, 65, 80, 100][i]}%` }}
                        />
                        <span className="text-sm text-gray-600">{month}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>الإيرادات الشهرية</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-end justify-around">
                    {['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'].map((month, i) => (
                      <div key={month} className="flex flex-col items-center gap-2">
                        <div 
                          className="w-12 bg-green-600 rounded-t"
                          style={{ height: `${[30, 45, 55, 70, 85, 95][i]}%` }}
                        />
                        <span className="text-sm text-gray-600">{month}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="support">
            <Card>
              <CardHeader>
                <CardTitle>تذاكر الدعم الفني</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { id: '1', subject: 'مشكلة في تسجيل الدخول', user: 'أحمد محمد', priority: 'high', status: 'open' },
                    { id: '2', subject: 'استفسار عن الكورس', user: 'سارة علي', priority: 'medium', status: 'open' },
                    { id: '3', subject: 'طلب استرداد', user: 'محمود حسن', priority: 'low', status: 'closed' },
                  ].map((ticket) => (
                    <div key={ticket.id} className="flex items-center gap-4 p-4 border rounded-lg">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <MessageSquare className="h-5 w-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="font-bold">{ticket.subject}</p>
                        <p className="text-sm text-gray-600">{ticket.user}</p>
                      </div>
                      <Badge 
                        variant={ticket.priority === 'high' ? 'destructive' : ticket.priority === 'medium' ? 'default' : 'secondary'}
                      >
                        {ticket.priority === 'high' ? 'عالي' : ticket.priority === 'medium' ? 'متوسط' : 'منخفض'}
                      </Badge>
                      <Badge variant={ticket.status === 'open' ? 'default' : 'secondary'}>
                        {ticket.status === 'open' ? 'مفتوح' : 'مغلق'}
                      </Badge>
                      <Button variant="outline" size="sm">
                        عرض
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
