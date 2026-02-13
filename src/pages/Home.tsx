import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { navigateTo, createLinkProps } from '@/router';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  BookOpen, 
  Play, 
  Star, 
  Users, 
  Award, 
  Clock,
  CheckCircle,
  ArrowLeft,
  GraduationCap,
  TrendingUp,
  Zap
} from 'lucide-react';

export function Home() {
  const { isAuthenticated } = useAuth();
  const { getFeaturedCourses } = useData();
  const featuredCourses = getFeaturedCourses();

  const stats = [
    { label: 'طالب مسجل', value: '5,000+', icon: Users },
    { label: 'كورس متاح', value: '50+', icon: BookOpen },
    { label: 'معلم خبير', value: '20+', icon: GraduationCap },
    { label: 'نسبة النجاح', value: '95%', icon: TrendingUp },
  ];

  const features = [
    {
      title: 'شرح مبسط وممتع',
      description: 'دروس مصممة بعناية لجعل الفيزياء سهلة وممتعة',
      icon: Play,
    },
    {
      title: 'تمارين تفاعلية',
      description: 'اختبارات وتمارين فورية مع تصحيح آلي',
      icon: CheckCircle,
    },
    {
      title: 'متابعة التقدم',
      description: 'تتبع تقدمك الدراسي بشكل دقيق ومفصل',
      icon: TrendingUp,
    },
    {
      title: 'شهادات معتمدة',
      description: 'احصل على شهادات إتمام معتمدة عند إكمال الكورسات',
      icon: Award,
    },
  ];

  const testimonials = [
    {
      name: 'محمد أحمد',
      grade: 'الصف الثالث الثانوي',
      content: 'المنصة ساعدتني كثيراً في فهم الفيزياء. الشرح واضح والتمارين مفيدة جداً.',
      rating: 5,
    },
    {
      name: 'سارة محمود',
      grade: 'الصف الثاني الثانوي',
      content: 'أفضل منصة تعليمية جربتها. المعلمون ممتازون والمحتوى عالي الجودة.',
      rating: 5,
    },
    {
      name: 'أحمد علي',
      grade: 'الصف الأول الثانوي',
      content: 'منصة رائعة بكل المقاييس. ساعدتني في تحسين درجاتي بشكل ملحوظ.',
      rating: 4,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 py-20 lg:py-32 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge className="bg-white/20 text-white border-0 text-sm px-4 py-1">
                <Zap className="w-4 h-4 ml-1" />
                منصة الفيزياء التعليمية الأولى في مصر
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                تعلم الفيزياء
                <span className="block text-yellow-300">بطريقة مبسطة وممتعة</span>
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed max-w-lg">
                انضم إلى آلاف الطلاب الذين يتعلمون الفيزياء مع أفضل المعلمين. 
                شرح مبسط، تمارين تفاعلية، ومتابعة مستمرة لتحقيق التفوق.
              </p>
              <div className="flex flex-wrap gap-4">
                {isAuthenticated ? (
                  <Button 
                    size="lg" 
                    className="bg-yellow-400 text-blue-900 hover:bg-yellow-500 font-bold text-lg px-8"
                    onClick={() => navigateTo('courses')}
                  >
                    استكشف الكورسات
                    <ArrowLeft className="mr-2 h-5 w-5" />
                  </Button>
                ) : (
                  <>
                    <Button 
                      size="lg" 
                      className="bg-yellow-400 text-blue-900 hover:bg-yellow-500 font-bold text-lg px-8"
                      onClick={() => navigateTo('register')}
                    >
                      ابدأ مجاناً
                      <ArrowLeft className="mr-2 h-5 w-5" />
                    </Button>
                    <Button 
                      size="lg" 
                      variant="outline" 
                      className="border-white text-white hover:bg-white/10 text-lg px-8"
                      onClick={() => navigateTo('courses')}
                    >
                      استكشف الكورسات
                    </Button>
                  </>
                )}
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-yellow-300" />
                  <span>محتوى مجاني</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-yellow-300" />
                  <span>شهادات معتمدة</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-yellow-300" />
                  <span>دعم فني 24/7</span>
                </div>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&h=600&fit=crop" 
                  alt="Physics Education"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center gap-3 bg-white/90 backdrop-blur rounded-lg p-3">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                      <Play className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">شاهد فيديو تعريفي</p>
                      <p className="text-sm text-gray-600">2:30 دقيقة</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-white rounded-xl p-4 shadow-xl">
                <div className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  <span className="font-bold text-gray-900">4.9/5</span>
                </div>
                <p className="text-sm text-gray-600">تقييم الطلاب</p>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-xl">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-blue-600" />
                  <span className="font-bold text-gray-900">5,000+</span>
                </div>
                <p className="text-sm text-gray-600">طالب مسجل</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6 text-center">
                  <stat.icon className="h-8 w-8 mx-auto mb-3 text-blue-600" />
                  <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                  <p className="text-gray-600">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              لماذا تختار PhysicsEdu؟
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نقدم لك تجربة تعليمية متكاملة تجمع بين الجودة والتفاعلية
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                الكورسات المميزة
              </h2>
              <p className="text-xl text-gray-600">
                ابدأ رحلتك التعليمية مع أفضل الكورسات
              </p>
            </div>
            <Button 
              variant="outline" 
              className="mt-4 md:mt-0 border-blue-600 text-blue-600 hover:bg-blue-50"
              onClick={() => navigateTo('courses')}
            >
              عرض جميع الكورسات
              <ArrowLeft className="mr-2 h-4 w-4" />
            </Button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCourses.map((course) => (
              <Card key={course.id} className="border-0 shadow-lg hover:shadow-xl transition-all overflow-hidden group cursor-pointer"
                onClick={() => navigateTo('course-detail', { id: course.id })}
              >
                <div className="relative">
                  <img 
                    src={course.thumbnail} 
                    alt={course.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
                  />
                  {course.discountPrice && (
                    <Badge className="absolute top-4 left-4 bg-red-500 text-white">
                      خصم {Math.round((1 - course.discountPrice / course.price) * 100)}%
                    </Badge>
                  )}
                  <Badge className="absolute top-4 right-4 bg-blue-600 text-white">
                    {course.grade}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm font-medium">{course.averageRating}</span>
                    <span className="text-sm text-gray-500">({course.totalReviews} تقييم)</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{course.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.shortDescription}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      <span>{course.lessonsCount} درس</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration} ساعة</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {course.discountPrice ? (
                        <>
                          <span className="text-2xl font-bold text-blue-600">{course.discountPrice} ج.م</span>
                          <span className="text-lg text-gray-400 line-through">{course.price} ج.م</span>
                        </>
                      ) : (
                        <span className="text-2xl font-bold text-blue-600">{course.price} ج.م</span>
                      )}
                    </div>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      التفاصيل
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              كيف تعمل المنصة؟
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              أربع خطوات بسيطة تفصلك عن التفوق في الفيزياء
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'سجل حسابك', description: 'أنشئ حسابك مجاناً في دقائق معدودة' },
              { step: '02', title: 'اختر كورسك', description: 'اختر من مجموعة واسعة من الكورسات المتخصصة' },
              { step: '03', title: 'تعلم بتركيز', description: 'شاهد الدروس وحل التمارين التفاعلية' },
              { step: '04', title: 'احصل على شهادتك', description: 'احصل على شهادة إتمام معتمدة' },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
                  <span className="text-5xl font-bold text-blue-100">{item.step}</span>
                  <h3 className="text-xl font-bold text-gray-900 mt-4 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -left-4 w-8 h-0.5 bg-blue-300"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              ماذا يقول طلابنا؟
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              آراء حقيقية من طلاب حققوا التفوق معنا
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`h-5 w-5 ${i < testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 leading-relaxed">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-lg font-bold text-blue-600">{testimonial.name[0]}</span>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.grade}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-6">
            جاهز لتحقيق التفوق في الفيزياء؟
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            انضم إلى آلاف الطلاب الذين يتعلمون الفيزياء بشكل مبسط وممتع
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {isAuthenticated ? (
              <Button 
                size="lg" 
                className="bg-yellow-400 text-blue-900 hover:bg-yellow-500 font-bold text-lg px-8"
                onClick={() => navigateTo('courses')}
              >
                استكشف الكورسات
                <ArrowLeft className="mr-2 h-5 w-5" />
              </Button>
            ) : (
              <>
                <Button 
                  size="lg" 
                  className="bg-yellow-400 text-blue-900 hover:bg-yellow-500 font-bold text-lg px-8"
                  onClick={() => navigateTo('register')}
                >
                  ابدأ مجاناً
                  <ArrowLeft className="mr-2 h-5 w-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white/10 text-lg px-8"
                  onClick={() => {}}
                >
                  تواصل معنا
                </Button>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
