'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { CheckCircle, XCircle, Clock } from 'lucide-react';

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      id: 1,
      question: 'کدام یک از موارد زیر یک نوع داده صحیح در Python است؟',
      options: [
        { id: 'a', text: 'string' },
        { id: 'b', text: 'integer' },
        { id: 'c', text: 'boolean' },
        { id: 'd', text: 'همه موارد بالا' },
      ],
      correct: 'd',
    },
    {
      id: 2,
      question: 'حلقه for در Python برای چه کار استفاده می‌شود؟',
      options: [
        { id: 'a', text: 'تکرار یک بلوک کد برای هر عنصر در یک دنباله' },
        { id: 'b', text: 'شرط‌بندی' },
        { id: 'c', text: 'تعریف توابع' },
        { id: 'd', text: 'ایمپورت ماژول‌ها' },
      ],
      correct: 'a',
    },
    {
      id: 3,
      question: 'نتیجه عبارت زیر چیست؟ 5 + 3 * 2',
      options: [
        { id: 'a', text: '11' },
        { id: 'b', text: '16' },
        { id: 'c', text: '13' },
        { id: 'd', text: '10' },
      ],
      correct: 'a',
    },
    {
      id: 4,
      question: 'کدام تابع برای دریافت طول یک رشته استفاده می‌شود؟',
      options: [
        { id: 'a', text: 'length()' },
        { id: 'b', text: 'len()' },
        { id: 'c', text: 'size()' },
        { id: 'd', text: 'count()' },
      ],
      correct: 'b',
    },
    {
      id: 5,
      question: 'لیست‌ها در Python چگونه تعریف می‌شوند؟',
      options: [
        { id: 'a', text: 'list = (1, 2, 3)' },
        { id: 'b', text: 'list = [1, 2, 3]' },
        { id: 'c', text: 'list = {1, 2, 3}' },
        { id: 'd', text: 'list = 1, 2, 3' },
      ],
      correct: 'b',
    },
  ];

  const handleSelectAnswer = (optionId: string) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: optionId,
    });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = () => {
    setShowResults(true);
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correct) {
        correct++;
      }
    });
    return Math.round((correct / questions.length) * 100);
  };

  const score = calculateScore();
  const question = questions[currentQuestion];
  const isAnswered = selectedAnswers[currentQuestion] !== undefined;

  if (showResults) {
    return (
      <div className="min-h-screen bg-slate-50 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <Card className="p-12 text-center">
            <div className="mb-6">
              {score >= 70 ? (
                <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
              ) : (
                <XCircle className="w-20 h-20 text-red-500 mx-auto mb-4" />
              )}
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              {score >= 70 ? 'تبریک!' : 'دوباره تلاش کنید'}
            </h1>
            <p className="text-6xl font-bold text-blue-600 mb-4">{score}%</p>
            <p className="text-lg text-slate-600 mb-8">
              شما {Object.values(selectedAnswers).filter((ans, idx) => ans === questions[idx].correct).length} از {questions.length} سوال را صحیح پاسخ دادید
            </p>

            <div className="space-y-3 mb-8">
              {questions.map((q, idx) => (
                <div key={idx} className="p-4 bg-slate-50 rounded-lg text-right">
                  <div className="flex items-start gap-3">
                    {selectedAnswers[idx] === q.correct ? (
                      <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-500 mt-1 flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900 mb-1">{q.question}</p>
                      <p className="text-sm text-slate-600">
                        پاسخ شما: {q.options.find(o => o.id === selectedAnswers[idx])?.text}
                      </p>
                      {selectedAnswers[idx] !== q.correct && (
                        <p className="text-sm text-green-600">
                          پاسخ صحیح: {q.options.find(o => o.id === q.correct)?.text}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              <Button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white">
                دوباره تلاش
              </Button>
              <Button variant="outline" className="flex-1 border-slate-300">
                بازگشت به دوره
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-3xl font-bold text-slate-900">آزمون درس ۳</h1>
            <div className="flex items-center gap-2 text-slate-600">
              <Clock className="w-5 h-5" />
              <span>۱۵ دقیقه</span>
            </div>
          </div>
          <Progress value={((currentQuestion + 1) / questions.length) * 100} className="h-2" />
          <p className="text-sm text-slate-600 mt-2">
            سوال {currentQuestion + 1} از {questions.length}
          </p>
        </div>

        {/* Question Card */}
        <Card className="p-8 mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-6">{question.question}</h2>

          <RadioGroup value={selectedAnswers[currentQuestion] || ''} onValueChange={handleSelectAnswer}>
            <div className="space-y-3">
              {question.options.map((option) => (
                <div key={option.id} className="flex items-center space-x-3 p-4 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
                  <RadioGroupItem value={option.id} id={option.id} />
                  <Label htmlFor={option.id} className="flex-1 cursor-pointer text-slate-900">
                    {option.text}
                  </Label>
                </div>
              ))}
            </div>
          </RadioGroup>
        </Card>

        {/* Navigation */}
        <div className="flex gap-4">
          <Button
            variant="outline"
            className="flex-1 border-slate-300"
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
          >
            قبلی
          </Button>

          {currentQuestion === questions.length - 1 ? (
            <Button
              className="flex-1 bg-green-600 hover:bg-green-700 text-white"
              onClick={handleSubmit}
              disabled={!isAnswered}
            >
              تکمیل و ارسال
            </Button>
          ) : (
            <Button
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
              onClick={handleNext}
              disabled={!isAnswered}
            >
              بعدی
            </Button>
          )}
        </div>

        {/* Question Indicator */}
        <div className="mt-8 flex flex-wrap gap-2">
          {questions.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentQuestion(idx)}
              className={`w-10 h-10 rounded-lg font-semibold transition ${
                idx === currentQuestion
                  ? 'bg-blue-600 text-white'
                  : selectedAnswers[idx]
                  ? 'bg-green-100 text-green-700'
                  : 'bg-slate-200 text-slate-600'
              }`}
            >
              {idx + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
