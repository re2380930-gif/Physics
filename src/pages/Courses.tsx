import { useState, useMemo } from 'react';
import { useData } from '@/contexts/DataContext';
import { navigateTo } from '@/router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  BookOpen, 
  Star, 
  Clock, 
  Users, 
  Search,
  Filter,
  ChevronDown,
  Play
} from 'lucide-react';

const GRADES = [
  { value: 'all', label: 'جميع الصفوف' },
  { value: 'الصف الأول الثانوي', label: 'الصف الأول الثانوي' },
  { value: 'الصف الثاني الثانوي', label: 'الصف الثاني الثانوي' },
  { value: 'الصف الثالث الثانوي', label: 'الصف الثالث الثانوي' },
];

const SORT_OPTIONS = [
  { value: 'popular', label: 'الأكثر شعبية' },
  { value: 'newest', label: 'الأحدث' },
  { value: 'price-low', label: 'السعر: من الأقل للأعلى' },
  { value: 'price-high', label: 'السعر: من الأعلى للأقل' },
  { value: 'rating', label: 'الأعلى تقييماً' },
];

export function Courses() {
  const { courses } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('all');
  const [selectedSort, setSelectedSort] = useState('popular');
  const [showFilters, setShowFilters] = useState(false);

  const filteredCourses = useMemo(() => {
    let result = [...courses];

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(course =>
        course.title.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query) ||
        course.subject.toLowerCase().includes(query)
      );
    }

    // Filter by grade
    if (selectedGrade !== 'all') {
      result = result.filter(course => course.grade === selectedGrade);
    }

    // Sort
    switch (selectedSort) {
      case 'popular':
        result.sort((a, b) => b.enrollmentCount - a.enrollmentCount);
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'price-low':
        result.sort((a, b) => (a.discountPrice || a.price) - (b.discountPrice || b.price));
        break;
      case 'price-high':
        result.sort((a, b) => (b.discountPrice || b.price) - (a.discountPrice || a.price));
        break;
      case 'rating':
        result.sort((a, b) => b.averageRating - a.averageRating);
        break;
    }

    return result;
  }, [courses, searchQuery, selectedGrade, selectedSort]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">الكورسات المتاحة</h1>
          <p className="text-gray-600">اختر من مجموعة واسعة من الكورسات المصممة خصيصاً لك</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <form onSubmit={handleSearch} className="flex-1">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
                <Input
                  type="search"
                  placeholder="ابحث عن كورس..."
                  className="w-full pr-12 h-12"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </form>

            {/* Filters */}
            <div className="flex gap-3">
              <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                <SelectTrigger className="w-[200px] h-12">
                  <SelectValue placeholder="الصف الدراسي" />
                </SelectTrigger>
                <SelectContent>
                  {GRADES.map((grade) => (
                    <SelectItem key={grade.value} value={grade.value}>
                      {grade.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedSort} onValueChange={setSelectedSort}>
                <SelectTrigger className="w-[200px] h-12">
                  <SelectValue placeholder="ترتيب حسب" />
                </SelectTrigger>
                <SelectContent>
                  {SORT_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                className="h-12 px-4"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="h-5 w-5 ml-2" />
                فلترة
                <ChevronDown className={`h-4 w-4 mr-2 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </Button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            تم العثور على <span className="font-bold text-gray-900">{filteredCourses.length}</span> كورس
          </p>
        </div>

        {/* Courses Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <Card 
                key={course.id} 
                className="border-0 shadow-lg hover:shadow-xl transition-all overflow-hidden group cursor-pointer"
                onClick={() => navigateTo('course-detail', { id: course.id })}
              >
                <div className="relative">
                  <img 
                    src={course.thumbnail} 
                    alt={course.title}
                    className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {course.discountPrice && (
                    <Badge className="absolute top-4 left-4 bg-red-500 text-white font-bold">
                      خصم {Math.round((1 - course.discountPrice / course.price) * 100)}%
                    </Badge>
                  )}
                  <Badge className="absolute top-4 right-4 bg-blue-600 text-white">
                    {course.grade}
                  </Badge>
                  {course.isFeatured && (
                    <Badge className="absolute bottom-4 right-4 bg-yellow-400 text-yellow-900">
                      <Star className="h-3 w-3 ml-1 fill-current" />
                      مميز
                    </Badge>
                  )}
                </div>
                <CardContent className="p-6">
                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-3">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-sm font-medium mr-1">{course.averageRating}</span>
                    </div>
                    <span className="text-sm text-gray-500">({course.totalReviews} تقييم)</span>
                    <span className="text-gray-300">|</span>
                    <div className="flex items-center text-sm text-gray-500">
                      <Users className="h-4 w-4 ml-1" />
                      {course.enrollmentCount}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.shortDescription}</p>

                  {/* Meta Info */}
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      <span>{course.lessonsCount} درس</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration} ساعة</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Play className="h-4 w-4" />
                      <span>{course.units?.length || 0} وحدة</span>
                    </div>
                  </div>

                  {/* Price and Action */}
                  <div className="flex items-center justify-between pt-4 border-t">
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
                    <Button 
                      size="sm" 
                      className="bg-blue-600 hover:bg-blue-700"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigateTo('course-detail', { id: course.id });
                      }}
                    >
                      عرض التفاصيل
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">لا توجد نتائج</h3>
            <p className="text-gray-600 mb-4">لم نجد أي كورسات تطابق بحثك</p>
            <Button 
              variant="outline" 
              onClick={() => {
                setSearchQuery('');
                setSelectedGrade('all');
              }}
            >
              مسح الفلاتر
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
