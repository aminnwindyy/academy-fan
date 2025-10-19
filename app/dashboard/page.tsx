'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BookOpen, Clock, Award, Settings, LogOut, Play, CheckCircle, Lock } from 'lucide-react';

export default function DashboardPage() {
  const enrolledCourses = [
    {
      id: 1,
      title: 'مبانی برنامه‌نویسی Python',
      instructor: 'دکتر احمدی',
      progress: 65,
      lessons: 24,
      completedLessons: 16,
      lastAccess: '۲ روز پیش',
    },
    {
      id: 2,
      title: 'طراحی و تحلیل الگوریتم‌ها',
      instructor: 'دکتر محمدی',
      progress: 40,
      lessons: 20,
      completedLessons: 8,
      lastAccess: '۵ روز پیش',
    },
    {
      id: 3,
      title: 'مهندسی نرم‌افزار',
      instructor: 'دکتر علی‌پور',
      progress: 15,
      lessons: 18,
      completedLessons: 3,
      lastAccess: 'هنوز شروع نشده',
    },
  ];

  const stats = [
    { label: 'ساعات یادگیری', value: '۴۲', icon: Clock },
    { label: 'دوره فعال', value: '۳', icon: BookOpen },
    { label: 'درس تکمیل شده', value: '۲۷', icon: CheckCircle },
    { label: 'امتیاز کسب شده', value: '۸۵۰', icon: Award },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">ف</span>
            </div>
            <div>
              <h1 className="font-bold text-slate-900">داشبورد</h1>
              <p className="text-xs text-slate-600">خوش آمدید، علی</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm" className="border-slate-300">
              <Settings className="w-4 h-4 ml-2" />
              تنظیمات
            </Button>
            <Button variant="outline" size="sm" className="border-slate-300">
              <LogOut className="w-4 h-4 ml-2" />
              خروج
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Card key={idx} className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                  </div>
                  <Icon className="w-8 h-8 text-blue-600 opacity-20" />
                </div>
              </Card>
            );
          })}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="courses" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="courses">دوره‌های من</TabsTrigger>
            <TabsTrigger value="progress">پیشرفت</TabsTrigger>
            <TabsTrigger value="certificates">گواهی‌ها</TabsTrigger>
          </TabsList>

          {/* Courses Tab */}
          <TabsContent value="courses" className="space-y-4">
            {enrolledCourses.map((course) => (
              <Card key={course.id} className="p-6 hover:shadow-md transition">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900 mb-1">{course.title}</h3>
                    <p className="text-sm text-slate-600">{course.instructor}</p>
                  </div>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Play className="w-4 h-4 ml-2" />
                    ادامه
                  </Button>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-slate-600">پیشرفت</span>
                      <span className="text-sm font-semibold text-slate-900">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-slate-600">درس‌های کل</p>
                      <p className="font-semibold text-slate-900">{course.lessons}</p>
                    </div>
                    <div>
                      <p className="text-slate-600">تکمیل شده</p>
                      <p className="font-semibold text-slate-900">{course.completedLessons}</p>
                    </div>
                    <div>
                      <p className="text-slate-600">آخرین دسترسی</p>
                      <p className="font-semibold text-slate-900">{course.lastAccess}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Progress Tab */}
          <TabsContent value="progress" className="space-y-4">
            <Card className="p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-6">آمار پیشرفت هفتگی</h3>
              <div className="space-y-4">
                {['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه', 'جمعه'].map((day, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <span className="w-16 text-sm text-slate-600">{day}</span>
                    <div className="flex-1 bg-slate-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${Math.random() * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-semibold text-slate-900 w-12">
                      {Math.floor(Math.random() * 120)} دقیقه
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Certificates Tab */}
          <TabsContent value="certificates" className="space-y-4">
            <Card className="p-12 text-center">
              <Lock className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-2">هنوز گواهی کسب نکرده‌اید</h3>
              <p className="text-slate-600">برای کسب گواهی، دوره‌ها را تکمیل کنید</p>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
