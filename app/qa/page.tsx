'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, ThumbsUp, Search, Plus } from 'lucide-react';

export default function QAPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewQuestion, setShowNewQuestion] = useState(false);
  const [newQuestion, setNewQuestion] = useState('');

  const questions = [
    {
      id: 1,
      title: 'تفاوت بین list و tuple در Python چیست؟',
      author: 'علی رضایی',
      course: 'مبانی برنامه‌نویسی Python',
      views: 234,
      answers: 3,
      votes: 12,
      answered: true,
      tags: ['Python', 'داده‌ساختار'],
      answers_list: [
        {
          id: 1,
          author: 'دکتر احمدی',
          role: 'مدرس',
          text: 'لیست‌ها قابل تغییر هستند اما tuple‌ها نه. این تفاوت اساسی است.',
          votes: 45,
          isAccepted: true,
        },
        {
          id: 2,
          author: 'فاطمه احمدی',
          role: 'دانشجو',
          text: 'علاوه بر این، tuple‌ها سریع‌تر هستند و می‌توانند به عنوان کلید دیکشنری استفاده شوند.',
          votes: 23,
          isAccepted: false,
        },
      ],
    },
    {
      id: 2,
      title: 'چگونه می‌توانم یک فایل را در Python بخوانم؟',
      author: 'محمد حسنی',
      course: 'مبانی برنامه‌نویسی Python',
      views: 156,
      answers: 2,
      votes: 8,
      answered: true,
      tags: ['Python', 'فایل'],
      answers_list: [
        {
          id: 1,
          author: 'دکتر احمدی',
          role: 'مدرس',
          text: 'از تابع open() استفاده کنید. مثال: with open("file.txt") as f: content = f.read()',
          votes: 32,
          isAccepted: true,
        },
      ],
    },
    {
      id: 3,
      title: 'آیا می‌توانم Python را برای توسعه وب استفاده کنم؟',
      author: 'سارا محمدی',
      course: 'مبانی برنامه‌نویسی Python',
      views: 89,
      answers: 1,
      votes: 5,
      answered: true,
      tags: ['Python', 'وب'],
      answers_list: [
        {
          id: 1,
          author: 'دکتر احمدی',
          role: 'مدرس',
          text: 'بله! فریم‌ورک‌هایی مثل Django و Flask برای توسعه وب با Python استفاده می‌شوند.',
          votes: 28,
          isAccepted: true,
        },
      ],
    },
  ];

  const filteredQuestions = questions.filter(q =>
    q.title.includes(searchQuery) || q.tags.some(tag => tag.includes(searchQuery))
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-4xl font-bold text-slate-900">پرسش و پاسخ</h1>
              <p className="text-slate-600 mt-2">سوالات خود را بپرسید و از جامعه یاد بگیرید</p>
            </div>
            <Button
              className="bg-blue-600 hover:bg-blue-700 text-white"
              onClick={() => setShowNewQuestion(!showNewQuestion)}
            >
              <Plus className="w-4 h-4 ml-2" />
              سوال جدید
            </Button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute right-3 top-3 w-5 h-5 text-slate-400" />
            <Input
              placeholder="جستجو در سوالات..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10"
            />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* New Question Form */}
        {showNewQuestion && (
          <Card className="p-6 mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">سوال جدید</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  عنوان سوال
                </label>
                <Input placeholder="سوال خود را به طور خلاصه بیان کنید" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  توضیحات
                </label>
                <Textarea
                  placeholder="جزئیات بیشتری درباره سوال خود بنویسید..."
                  rows={6}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-900 mb-2">
                  برچسب‌ها
                </label>
                <Input placeholder="Python, Django, ..." />
              </div>
              <div className="flex gap-3">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                  ارسال سوال
                </Button>
                <Button
                  variant="outline"
                  className="border-slate-300"
                  onClick={() => setShowNewQuestion(false)}
                >
                  انصراف
                </Button>
              </div>
            </div>
          </Card>
        )}

        {/* Questions List */}
        <div className="space-y-4">
          {filteredQuestions.map((question) => (
            <Card key={question.id} className="p-6 hover:shadow-md transition cursor-pointer">
              <div className="flex gap-6">
                {/* Stats */}
                <div className="flex flex-col items-center gap-2 text-center min-w-fit">
                  <div className="text-2xl font-bold text-slate-900">{question.votes}</div>
                  <div className="text-xs text-slate-600">رای</div>
                  <div className="text-2xl font-bold text-slate-900">{question.answers}</div>
                  <div className="text-xs text-slate-600">پاسخ</div>
                  <div className="text-2xl font-bold text-slate-900">{question.views}</div>
                  <div className="text-xs text-slate-600">بازدید</div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-lg font-bold text-blue-600 hover:text-blue-700">
                      {question.title}
                    </h3>
                    {question.answered && (
                      <Badge className="bg-green-100 text-green-700">پاسخ داده شده</Badge>
                    )}
                  </div>

                  <p className="text-slate-600 mb-3 text-sm">
                    {question.course}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {question.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="bg-slate-100 text-slate-700">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 text-xs text-slate-600">
                    <span>پرسش‌کننده: {question.author}</span>
                    <span>•</span>
                    <span>۲ روز پیش</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Question Detail View (Example) */}
        {filteredQuestions.length > 0 && (
          <Card className="p-8 mt-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                {filteredQuestions[0].title}
              </h2>
              <div className="flex items-center gap-4 text-slate-600 text-sm">
                <span>پرسش‌کننده: {filteredQuestions[0].author}</span>
                <span>•</span>
                <span>دوره: {filteredQuestions[0].course}</span>
                <span>•</span>
                <span>{filteredQuestions[0].views} بازدید</span>
              </div>
            </div>

            {/* Answers */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-900">
                {filteredQuestions[0].answers} پاسخ
              </h3>

              {filteredQuestions[0].answers_list.map((answer) => (
                <div key={answer.id} className="p-6 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center gap-2">
                      <ThumbsUp className="w-5 h-5 text-slate-400 cursor-pointer hover:text-blue-600" />
                      <span className="text-sm font-semibold text-slate-900">{answer.votes}</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-semibold text-slate-900">{answer.author}</span>
                        {answer.role === 'مدرس' && (
                          <Badge className="bg-blue-100 text-blue-700 text-xs">مدرس</Badge>
                        )}
                        {answer.isAccepted && (
                          <Badge className="bg-green-100 text-green-700 text-xs">✓ پاسخ صحیح</Badge>
                        )}
                      </div>
                      <p className="text-slate-700 leading-relaxed">{answer.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* New Answer Form */}
            <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-slate-900 mb-4">پاسخ خود را بنویسید</h4>
              <Textarea
                placeholder="پاسخ خود را اینجا بنویسید..."
                rows={4}
                className="mb-4"
              />
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                ارسال پاسخ
              </Button>
            </div>
          </Card>
        )}
      </main>
    </div>
  );
}
