'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Download, MessageCircle, FileText, Settings, Volume2, Maximize } from 'lucide-react';

export default function CoursePage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showSubtitles, setShowSubtitles] = useState(true);

  const lessons = [
    { id: 1, title: 'درس ۱: مقدمه و نصب', duration: '۲۵:۳۰', completed: true },
    { id: 2, title: 'درس ۲: متغیرها و انواع داده', duration: '۳۲:۱۵', completed: true },
    { id: 3, title: 'درس ۳: شرط‌ها و حلقه‌ها', duration: '۴۵:۰۰', completed: false, active: true },
    { id: 4, title: 'درس ۴: توابع', duration: '۳۸:۲۰', completed: false },
    { id: 5, title: 'درس ۵: لیست‌ها و دیکشنری', duration: '۴۲:۱۰', completed: false },
  ];

  const resources = [
    { name: 'کد منبع درس', type: 'zip', size: '۲.۵ MB' },
    { name: 'اسلاید‌های ارائه', type: 'pdf', size: '۸.۳ MB' },
    { name: 'تمرین‌های عملی', type: 'pdf', size: '۱.۲ MB' },
  ];

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-slate-900">مبانی برنامه‌نویسی Python</h1>
          <p className="text-slate-600 mt-1">دکتر احمدی</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Video Player */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden mb-6">
              <div className="bg-black relative">
                <video
                  ref={videoRef}
                  className="w-full aspect-video bg-black"
                  onTimeUpdate={handleTimeUpdate}
                  onLoadedMetadata={handleLoadedMetadata}
                  onEnded={() => setIsPlaying(false)}
                >
                  <source src="https://commondatastorage.googleapis.com/gtv-videos-library/sample/BigBuckBunny.mp4" type="video/mp4" />
                </video>

                {/* Subtitles Overlay */}
                {showSubtitles && (
                  <div className="absolute bottom-20 left-0 right-0 text-center">
                    <p className="text-white text-lg bg-black/50 py-2 px-4 inline-block rounded">
                      این یک نمونه زیرنویس فارسی است
                    </p>
                  </div>
                )}

                {/* Controls */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                  {/* Progress Bar */}
                  <div className="mb-4">
                    <input
                      type="range"
                      min="0"
                      max={duration}
                      value={currentTime}
                      onChange={(e) => {
                        if (videoRef.current) {
                          videoRef.current.currentTime = parseFloat(e.target.value);
                        }
                      }}
                      className="w-full h-1 bg-slate-600 rounded cursor-pointer"
                    />
                  </div>

                  {/* Control Buttons */}
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-4">
                      <button onClick={handlePlayPause} className="hover:opacity-80">
                        {isPlaying ? '⏸' : '▶'}
                      </button>
                      <Volume2 className="w-5 h-5 cursor-pointer hover:opacity-80" />
                      <span className="text-sm">
                        {formatTime(currentTime)} / {formatTime(duration)}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <select
                        value={playbackRate}
                        onChange={(e) => {
                          const rate = parseFloat(e.target.value);
                          setPlaybackRate(rate);
                          if (videoRef.current) {
                            videoRef.current.playbackRate = rate;
                          }
                        }}
                        className="bg-slate-700 text-white text-sm px-2 py-1 rounded"
                      >
                        <option value={0.5}>۰.۵x</option>
                        <option value={1}>۱x</option>
                        <option value={1.5}>۱.۵x</option>
                        <option value={2}>۲x</option>
                      </select>
                      <button
                        onClick={() => setShowSubtitles(!showSubtitles)}
                        className={`text-sm px-2 py-1 rounded ${showSubtitles ? 'bg-blue-600' : 'bg-slate-700'}`}
                      >
                        CC
                      </button>
                      <Maximize className="w-5 h-5 cursor-pointer hover:opacity-80" />
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Tabs */}
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="mb-4">
                <TabsTrigger value="description">توضیحات</TabsTrigger>
                <TabsTrigger value="resources">منابع</TabsTrigger>
                <TabsTrigger value="qa">پرسش و پاسخ</TabsTrigger>
              </TabsList>

              <TabsContent value="description">
                <Card className="p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4">درس ۳: شرط‌ها و حلقه‌ها</h3>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    در این درس، ما یاد می‌گیریم چگونه از شرط‌ها (if, elif, else) و حلقه‌ها (for, while) در Python استفاده کنیم. این مفاهیم بنیادی برای نوشتن برنامه‌های پیچیده‌تر ضروری هستند.
                  </p>
                  <p className="text-slate-700 leading-relaxed">
                    ما مثال‌های عملی متعددی را بررسی خواهیم کرد و تمرین‌های عملی انجام خواهیم داد.
                  </p>
                </Card>
              </TabsContent>

              <TabsContent value="resources">
                <Card className="p-6 space-y-3">
                  {resources.map((resource, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="font-semibold text-slate-900">{resource.name}</p>
                          <p className="text-sm text-slate-600">{resource.size}</p>
                        </div>
                      </div>
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </Card>
              </TabsContent>

              <TabsContent value="qa">
                <Card className="p-6">
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <p className="font-semibold text-slate-900 mb-2">سوال: تفاوت while و for چیست؟</p>
                      <p className="text-slate-700 text-sm mb-3">علی رضایی</p>
                      <p className="text-slate-700">حلقه for برای تکرار بر روی یک دنباله استفاده می‌شود، در حالی که while تا زمانی که شرط درست باشد ادامه می‌یابد.</p>
                    </div>
                    <Button className="w-full bg-blue-600 hover:bg-blue-700">
                      <MessageCircle className="w-4 h-4 ml-2" />
                      پرسش جدید
                    </Button>
                  </div>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div>
            <Card className="p-6 sticky top-20">
              <h3 className="text-lg font-bold text-slate-900 mb-4">درس‌های دوره</h3>
              <div className="space-y-2">
                {lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className={`p-3 rounded-lg cursor-pointer transition ${
                      lesson.active
                        ? 'bg-blue-100 border-2 border-blue-600'
                        : 'bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-1">
                        {lesson.completed ? (
                          <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">✓</div>
                        ) : (
                          <div className="w-5 h-5 bg-slate-300 rounded-full" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className={`text-sm font-semibold ${lesson.active ? 'text-blue-900' : 'text-slate-900'}`}>
                          {lesson.title}
                        </p>
                        <p className="text-xs text-slate-600">{lesson.duration}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
