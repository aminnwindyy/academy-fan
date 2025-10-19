'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Users, BookOpen, Award, ChevronRight, Play, MessageCircle, Zap } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [activeTab, setActiveTab] = useState('courses');

  const courses = [
    {
      id: 1,
      title: 'مبانی برنامه‌نویسی Python',
      instructor: 'دکتر احمدی',
      rating: 4.8,
      students: 1250,
      price: '۲۹۹,۰۰۰ تومان',
      image: 'bg-gradient-to-br from-blue-600 to-blue-800',
      level: 'مبتدی',
    },
    {
      id: 2,
      title: 'طراحی و تحلیل الگوریتم‌ها',
      instructor: 'دکتر محمدی',
      rating: 4.9,
      students: 890,
      price: '۳۹۹,۰۰۰ تومان',
      image: 'bg-gradient-to-br from-blue-700 to-blue-900',
      level: 'متوسط',
    },
    {
      id: 3,
      title: 'مهندسی نرم‌افزار',
      instructor: 'دکتر علی‌پور',
      rating: 4.7,
      students: 650,
      price: '۴۹۹,۰۰۰ تومان',
      image: 'bg-gradient-to-br from-blue-800 to-slate-900',
      level: 'پیشرفته',
    },
  ];

  const testimonials = [
    {
      name: 'علی رضایی',
      role: 'دانشجوی مهندسی کامپیوتر',
      text: 'دوره‌های آکادمی فنیار واقعاً تغییر دهنده بود. مدرسین بسیار حرفه‌ای و محتوا بسیار جامع است.',
      rating: 5,
    },
    {
      name: 'فاطمه احمدی',
      role: 'مهندس نرم‌افزار',
      text: 'بهترین سرمایه‌گذاری برای توسعه مهارت‌های فنی من بود. توصیه می‌کنم!',
      rating: 5,
    },
    {
      name: 'محمد حسنی',
      role: 'دانشجوی مهندسی برق',
      text: 'محتوای عملی و مرتبط با دنیای واقعی. بسیار راضی هستم.',
      rating: 4.5,
    },
  ];

  const stats = [
    { label: 'دانشجو', value: '۵۰۰۰+', icon: Users },
    { label: 'دوره', value: '۱۵۰+', icon: BookOpen },
    { label: 'مدرس', value: '۱۰۰+', icon: Award },
    { label: 'ساعت محتوا', value: '۱۰۰۰۰+', icon: Play },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">ف</span>
            </div>
            <span className="font-bold text-xl text-slate-900">آکادمی فنیار</span>
          </div>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#courses" className="text-slate-600 hover:text-slate-900 transition">دوره‌ها</a>
            <a href="#about" className="text-slate-600 hover:text-slate-900 transition">درباره ما</a>
            <a href="#testimonials" className="text-slate-600 hover:text-slate-900 transition">نظرات</a>
            <a href="#contact" className="text-slate-600 hover:text-slate-900 transition">تماس</a>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="border-slate-300">ورود</Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">ثبت‌نام</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-slate-50 py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-100">تحت نظارت دانشگاه فردوسی</Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6">
            آموزش مهندسی فنی <span className="text-blue-600">درجه اول</span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            دوره‌های تخصصی برنامه‌نویسی، مهندسی نرم‌افزار و فناوری‌های جدید از بهترین مدرسین
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
              شروع یادگیری
            </Button>
            <Button size="lg" variant="outline" className="border-slate-300">
              مشاهده دوره‌ها
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="text-center">
                <Icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                <div className="text-slate-600">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">دوره‌های محبوب</h2>
            <p className="text-lg text-slate-600">بهترین دوره‌های آموزشی برای توسعه مهارت‌های فنی</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Card key={course.id} className="overflow-hidden hover:shadow-lg transition">
                <div className={`h-40 ${course.image}`} />
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700">{course.level}</Badge>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold">{course.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{course.title}</h3>
                  <p className="text-sm text-slate-600 mb-4">{course.instructor}</p>
                  <div className="flex items-center gap-4 text-sm text-slate-600 mb-4">
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {course.students}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-blue-600">{course.price}</span>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">درباره آکادمی فنیار</h2>
            <p className="text-lg text-slate-600 mb-4">
              آکادمی فنیار یک پلتفرم آموزشی تخصصی است که تحت نظارت دانشگاه فردوسی فعالیت می‌کند و به آموزش مهندسی فنی و فناوری‌های جدید می‌پردازد.
            </p>
            <p className="text-lg text-slate-600 mb-6">
              ما با بهترین مدرسین و متخصصان صنعت همکاری می‌کنیم تا محتوای باکیفیت و عملی را برای دانشجویان فراهم کنیم.
            </p>
            <div className="space-y-3">
              {['محتوای تخصصی و به‌روز', 'مدرسین با تجربه', 'پشتیبانی ۲۴/۷', 'گواهی معتبر'].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <Zap className="w-5 h-5 text-blue-600" />
                  <span className="text-slate-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl h-96" />
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">نظرات دانشجویان</h2>
            <p className="text-lg text-slate-600">تجربیات واقعی دانشجویان ما</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, idx) => (
              <Card key={idx} className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < Math.floor(testimonial.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'}`}
                    />
                  ))}
                </div>
                <p className="text-slate-700 mb-4">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-600">{testimonial.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-12 text-center text-white">
            <h2 className="text-4xl font-bold mb-4">آماده شروع هستید؟</h2>
            <p className="text-lg mb-8 opacity-90">امروز ثبت‌نام کنید و از بهترین دوره‌های آموزشی بهره‌مند شوید</p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100">
                ثبت‌نام رایگان
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                تماس با ما
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <span className="font-bold">ف</span>
                </div>
                <span className="font-bold">آکادمی فنیار</span>
              </div>
              <p className="text-slate-400">آموزش مهندسی فنی درجه اول</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">دوره‌ها</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">برنامه‌نویسی</a></li>
                <li><a href="#" className="hover:text-white transition">مهندسی نرم‌افزار</a></li>
                <li><a href="#" className="hover:text-white transition">فناوری‌های جدید</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">درباره</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">درباره ما</a></li>
                <li><a href="#" className="hover:text-white transition">تماس</a></li>
                <li><a href="#" className="hover:text-white transition">بلاگ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">قانونی</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">شرایط استفاده</a></li>
                <li><a href="#" className="hover:text-white transition">حریم خصوصی</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>© ۱۴۰۴ آکادمی فنیار. تحت نظارت دانشگاه فردوسی. تمام حقوق محفوظ است.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
