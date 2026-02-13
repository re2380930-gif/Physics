import { useState, useEffect } from 'react';
import { useParams } from '@/router';
import { useAuth } from '@/contexts/AuthContext';
import { useData } from '@/contexts/DataContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX,
  Maximize,
  Settings,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  FileText,
  Lock,
  ChevronDown,
  ChevronUp,
  Clock,
  MessageSquare
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export function Learn() {
  const params = useParams();
  const courseId = params?.courseId || '';
  const { user } = useAuth();
  const { getCourseById, getEnrollmentByCourseId, updateProgress } = useData();
  
  const course = getCourseById(courseId);
  const enrollment = getEnrollmentByCourseId(courseId);
  
  const [currentLessonId, setCurrentLessonId] = useState<string>('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);
  const [showSidebar, setShowSidebar] = useState(true);
  const [expandedUnits, setExpandedUnits] = useState<string[]>([]);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  useEffect(() => {
    if (course && !currentLessonId) {
      const firstLesson = course.units?.[0]?.lessons?.[0];
      if (firstLesson) {
        setCurrentLessonId(firstLesson.id);
        setExpandedUnits([course.units[0].id]);
      }
    }
  }, [course, currentLessonId]);

  if (!course || !enrollment) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">الكورس غير متاح</h1>
          <p className="text-gray-600 mb-4">يجب الاشتراك في الكورس أولاً</p>
        </div>
      </div>
    );
  }

  const currentLesson = course.units?.flatMap(u => u.lessons).find(l => l.id === currentLessonId);
  const currentQuiz = currentLesson?.quiz;

  const allLessons = course.units?.flatMap(u => u.lessons) || [];
  const currentLessonIndex = allLessons.findIndex(l => l.id === currentLessonId);
  const nextLesson = allLessons[currentLessonIndex + 1];
  const prevLesson = allLessons[currentLessonIndex - 1];

  const handleLessonChange = (lessonId: string) => {
    setCurrentLessonId(lessonId);
    setQuizAnswers({});
    setQuizSubmitted(false);
    setShowQuiz(false);
  };

  const handleNextLesson = () => {
    if (nextLesson) {
      handleLessonChange(nextLesson.id);
    }
  };

  const handlePrevLesson = () => {
    if (prevLesson) {
      handleLessonChange(prevLesson.id);
    }
  };

  const toggleUnit = (unitId: string) => {
    setExpandedUnits(prev => 
      prev.includes(unitId) 
        ? prev.filter(id => id !== unitId)
        : [...prev, unitId]
    );
  };

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
    let correct = 0;
    currentQuiz?.questions.forEach(q => {
      if (quizAnswers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    const score = (correct / (currentQuiz?.questions.length || 1)) * 100;
    
    if (score >= (currentQuiz?.passingScore || 70)) {
      updateProgress({
        userId: user?.id || '',
        courseId: course.id,
        lessonId: currentLessonId,
        completed: true,
        watchedSeconds: currentLesson?.duration || 0,
        completedAt: new Date().toISOString(),
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Top Navigation */}
      <div className="bg-gray-800 border-b border-gray-700">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white" onClick={() => {}}>
              <ChevronLeft className="ml-2 h-4 w-4" />
              العودة للوحة التحكم
            </Button>
            <div className="h-6 w-px bg-gray-600" />
            <div>
              <h1 className="text-white font-medium line-clamp-1">{course.title}</h1>
              <p className="text-gray-400 text-sm">{currentLesson?.title}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span>تقدمك في الكورس</span>
                <Progress value={enrollment.completionPercentage} className="w-32 h-2" />
                <span>{Math.round(enrollment.completionPercentage)}%</span>
              </div>
            </div>
            <Button 
              variant="ghost" 
              size="icon"
              className="text-gray-300 lg:hidden"
              onClick={() => setShowSidebar(!showSidebar)}
            >
              {showSidebar ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Main Content */}
        <div className={`flex-1 ${showSidebar ? 'lg:mr-80' : ''}`}>
          {/* Video Player */}
          <div className="relative aspect-video bg-black">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white">
                <Play className="h-20 w-20 mx-auto mb-4 opacity-50" />
                <p className="text-xl">مشغل الفيديو</p>
                <p className="text-gray-400">{currentLesson?.title}</p>
              </div>
            </div>
            
            {/* Video Controls */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
              <Progress value={videoProgress} className="mb-4" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="text-white hover:text-blue-400"
                  >
                    {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                  </button>
                  <button 
                    onClick={() => setIsMuted(!isMuted)}
                    className="text-white hover:text-blue-400"
                  >
                    {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                  </button>
                  <span className="text-white text-sm">
                    00:00 / {Math.floor((currentLesson?.duration || 0) / 60)}:{((currentLesson?.duration || 0) % 60).toString().padStart(2, '0')}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <button className="text-white hover:text-blue-400">
                    <Settings className="h-5 w-5" />
                  </button>
                  <button className="text-white hover:text-blue-400">
                    <Maximize className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Lesson Content */}
          <div className="bg-white">
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="w-full justify-start rounded-none border-b bg-white px-4">
                <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
                <TabsTrigger value="resources">الموارد</TabsTrigger>
                <TabsTrigger value="quiz">الاختبار</TabsTrigger>
                <TabsTrigger value="discussion">المناقشة</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="p-6">
                <h2 className="text-2xl font-bold mb-4">{currentLesson?.title}</h2>
                <p className="text-gray-600 leading-relaxed">{currentLesson?.description}</p>
                
                <div className="flex items-center gap-4 mt-6">
                  <Button
                    variant="outline"
                    onClick={handlePrevLesson}
                    disabled={!prevLesson}
                  >
                    <ChevronRight className="ml-2 h-4 w-4" />
                    الدرس السابق
                  </Button>
                  <Button
                    onClick={handleNextLesson}
                    disabled={!nextLesson}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    الدرس التالي
                    <ChevronLeft className="mr-2 h-4 w-4" />
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="resources" className="p-6">
                <h3 className="text-xl font-bold mb-4">الموارد المرفقة</h3>
                {currentLesson?.resources && currentLesson.resources.length > 0 ? (
                  <div className="space-y-3">
                    {currentLesson.resources.map((resource) => (
                      <div 
                        key={resource.id} 
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                      >
                        <div className="flex items-center gap-3">
                          <FileText className="h-8 w-8 text-blue-600" />
                          <div>
                            <p className="font-medium">{resource.title}</p>
                            <p className="text-sm text-gray-500">{resource.type.toUpperCase()}</p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          تحميل
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-600">لا توجد موارد مرفقة</p>
                )}
              </TabsContent>

              <TabsContent value="quiz" className="p-6">
                {currentQuiz ? (
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="text-xl font-bold">{currentQuiz.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {currentQuiz.timeLimit} دقيقة
                        </span>
                        <span>{currentQuiz.questions.length} سؤال</span>
                      </div>
                    </div>

                    {!showQuiz ? (
                      <div className="text-center py-8">
                        <p className="text-gray-600 mb-4">{currentQuiz.description}</p>
                        <Button onClick={() => setShowQuiz(true)} className="bg-blue-600 hover:bg-blue-700">
                          بدء الاختبار
                        </Button>
                      </div>
                    ) : quizSubmitted ? (
                      <div className="space-y-6">
                        {currentQuiz.questions.map((q, i) => {
                          const isCorrect = quizAnswers[q.id] === q.correctAnswer;
                          return (
                            <div key={q.id} className={`p-4 rounded-lg ${isCorrect ? 'bg-green-50' : 'bg-red-50'}`}>
                              <p className="font-medium mb-3">{i + 1}. {q.question}</p>
                              <p className="text-sm">
                                إجابتك: <span className={isCorrect ? 'text-green-600' : 'text-red-600'}>{quizAnswers[q.id]}</span>
                              </p>
                              {!isCorrect && (
                                <p className="text-sm text-green-600">
                                  الإجابة الصحيحة: {q.correctAnswer}
                                </p>
                              )}
                              {q.explanation && (
                                <p className="text-sm text-gray-600 mt-2">{q.explanation}</p>
                              )}
                            </div>
                          );
                        })}
                        <Button onClick={() => setShowQuiz(false)} variant="outline">
                          إغلاق
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {currentQuiz.questions.map((q, i) => (
                          <div key={q.id} className="p-4 border rounded-lg">
                            <p className="font-medium mb-3">{i + 1}. {q.question}</p>
                            {q.type === 'multiple_choice' && q.options && (
                              <div className="space-y-2">
                                {q.options.map((option) => (
                                  <label 
                                    key={option} 
                                    className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 cursor-pointer"
                                  >
                                    <input
                                      type="radio"
                                      name={q.id}
                                      value={option}
                                      onChange={(e) => setQuizAnswers({ ...quizAnswers, [q.id]: e.target.value })}
                                      className="w-4 h-4 text-blue-600"
                                    />
                                    <span>{option}</span>
                                  </label>
                                ))}
                              </div>
                            )}
                            {q.type === 'true_false' && (
                              <div className="space-y-2">
                                <label className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 cursor-pointer">
                                  <input
                                    type="radio"
                                    name={q.id}
                                    value="true"
                                    onChange={(e) => setQuizAnswers({ ...quizAnswers, [q.id]: e.target.value })}
                                    className="w-4 h-4 text-blue-600"
                                  />
                                  <span>صح</span>
                                </label>
                                <label className="flex items-center gap-2 p-2 rounded hover:bg-gray-50 cursor-pointer">
                                  <input
                                    type="radio"
                                    name={q.id}
                                    value="false"
                                    onChange={(e) => setQuizAnswers({ ...quizAnswers, [q.id]: e.target.value })}
                                    className="w-4 h-4 text-blue-600"
                                  />
                                  <span>خطأ</span>
                                </label>
                              </div>
                            )}
                          </div>
                        ))}
                        <Button onClick={handleQuizSubmit} className="bg-blue-600 hover:bg-blue-700">
                          إرسال الإجابات
                        </Button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-gray-600">لا يوجد اختبار لهذا الدرس</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="discussion" className="p-6">
                <div className="text-center py-8">
                  <MessageSquare className="h-12 w-12 mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-600">قسم المناقشة قيد التطوير</p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Sidebar - Course Content */}
        {showSidebar && (
          <div className="fixed inset-y-0 right-0 w-80 bg-white border-l overflow-y-auto z-50 lg:static">
            <div className="p-4 border-b">
              <h3 className="font-bold">محتوى الكورس</h3>
              <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                <Progress value={enrollment.completionPercentage} className="flex-1 h-2" />
                <span>{Math.round(enrollment.completionPercentage)}%</span>
              </div>
            </div>
            <div className="divide-y">
              {course.units?.map((unit) => (
                <div key={unit.id}>
                  <button
                    onClick={() => toggleUnit(unit.id)}
                    className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100"
                  >
                    <div className="text-right">
                      <p className="font-medium text-sm">{unit.title}</p>
                      <p className="text-xs text-gray-500">{unit.lessons.length} درس</p>
                    </div>
                    {expandedUnits.includes(unit.id) ? (
                      <ChevronUp className="h-4 w-4 text-gray-400" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-gray-400" />
                    )}
                  </button>
                  {expandedUnits.includes(unit.id) && (
                    <div className="divide-y">
                      {unit.lessons.map((lesson) => (
                        <button
                          key={lesson.id}
                          onClick={() => handleLessonChange(lesson.id)}
                          className={`w-full flex items-center gap-3 p-3 text-right hover:bg-gray-50 ${
                            lesson.id === currentLessonId ? 'bg-blue-50 border-r-2 border-blue-600' : ''
                          }`}
                        >
                          <div className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0">
                            {lesson.id === currentLessonId ? (
                              <Play className="h-4 w-4 text-blue-600" />
                            ) : (
                              <CheckCircle className="h-4 w-4 text-green-500" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className={`text-sm truncate ${lesson.id === currentLessonId ? 'font-medium text-blue-600' : ''}`}>
                              {lesson.title}
                            </p>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <Clock className="h-3 w-3" />
                              <span>{Math.floor(lesson.duration / 60)}:{(lesson.duration % 60).toString().padStart(2, '0')}</span>
                              {lesson.quiz && <span>• اختبار</span>}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
