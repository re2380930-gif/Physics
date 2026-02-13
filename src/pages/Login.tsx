import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { navigateTo, createLinkProps } from '@/router';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Checkbox } from '@/components/ui/checkbox';
import { BookOpen, Eye, EyeOff, Loader2 } from 'lucide-react';

export function Login() {
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      await login(formData.email, formData.password);
      navigateTo('dashboard');
    } catch (err: any) {
      setError(err.message || 'حدث خطأ أثناء تسجيل الدخول');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <a {...createLinkProps('home')} className="flex items-center gap-2 cursor-pointer">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-800 shadow-lg">
              <BookOpen className="h-7 w-7 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-900">
              Physics<span className="text-blue-600">Edu</span>
            </span>
          </a>
        </div>

        <Card className="border-0 shadow-xl">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl font-bold">تسجيل الدخول</CardTitle>
            <CardDescription>
              أدخل بياناتك للوصول إلى حسابك
            </CardDescription>
          </CardHeader>

          <CardContent>
            {error && (
              <Alert variant="destructive" className="mb-4">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">البريد الإلكتروني</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="text-left"
                  dir="ltr"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">كلمة المرور</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    className="text-left pr-10"
                    dir="ltr"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <Checkbox
                    id="remember"
                    checked={formData.rememberMe}
                    onCheckedChange={(checked) => 
                      setFormData({ ...formData, rememberMe: checked as boolean })
                    }
                  />
                  <Label htmlFor="remember" className="text-sm font-normal cursor-pointer">
                    تذكرني
                  </Label>
                </div>
                <a 
                  href="#"
                  onClick={(e) => { e.preventDefault(); }}
                  className="text-sm text-blue-600 hover:text-blue-700"
                >
                  نسيت كلمة المرور؟
                </a>
              </div>

              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="ml-2 h-4 w-4 animate-spin" />
                    جاري تسجيل الدخول...
                  </>
                ) : (
                  'تسجيل الدخول'
                )}
              </Button>
            </form>

            {/* Demo Accounts */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 text-center mb-3">حسابات تجريبية:</p>
              <div className="space-y-2 text-sm">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, email: 'student@physics.edu', password: 'password' })}
                  className="w-full text-left p-2 rounded bg-white border hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium">طالب:</span> student@physics.edu / password
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, email: 'teacher@physics.edu', password: 'password' })}
                  className="w-full text-left p-2 rounded bg-white border hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium">معلم:</span> teacher@physics.edu / password
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, email: 'admin@physics.edu', password: 'password' })}
                  className="w-full text-left p-2 rounded bg-white border hover:bg-gray-50 transition-colors"
                >
                  <span className="font-medium">مشرف:</span> admin@physics.edu / password
                </button>
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex flex-col space-y-4">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-500">أو</span>
              </div>
            </div>

            <p className="text-center text-sm text-gray-600">
              ليس لديك حساب؟{' '}
              <a {...createLinkProps('register')} className="font-medium text-blue-600 hover:text-blue-700 cursor-pointer">
                إنشاء حساب جديد
              </a>
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
