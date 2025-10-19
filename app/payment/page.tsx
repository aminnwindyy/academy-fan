'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CreditCard, Wallet, Percent, CheckCircle } from 'lucide-react';

export default function PaymentPage() {
  const [step, setStep] = useState<'course' | 'payment' | 'success'>('course');
  const [paymentMethod, setPaymentMethod] = useState('bank');
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const course = {
    title: 'مبانی برنامه‌نویسی Python',
    instructor: 'دکتر احمدی',
    price: 299000,
    image: 'bg-gradient-to-br from-blue-600 to-blue-800',
  };

  const applyCoupon = () => {
    if (couponCode === 'FANIYAR20') {
      setDiscount(0.2);
    } else if (couponCode === 'STUDENT10') {
      setDiscount(0.1);
    }
  };

  const finalPrice = course.price * (1 - discount);

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">تکمیل خرید</h1>
          <p className="text-slate-600">دوره را خریداری کنید و یادگیری را شروع کنید</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {step === 'course' && (
              <Card className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">انتخاب دوره</h2>
                <div className="flex gap-6 mb-8">
                  <div className={`w-32 h-32 rounded-lg ${course.image}`} />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900 mb-2">{course.title}</h3>
                    <p className="text-slate-600 mb-4">{course.instructor}</p>
                    <div className="space-y-2 text-sm text-slate-600">
                      <p>✓ ۲۴ درس ویدیویی</p>
                      <p>✓ ۴۵ ساعت محتوا</p>
                      <p>✓ گواهی معتبر</p>
                      <p>✓ دسترسی مادام‌العمر</p>
                    </div>
                  </div>
                </div>
                <Button
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => setStep('payment')}
                >
                  ادامه به پرداخت
                </Button>
              </Card>
            )}

            {step === 'payment' && (
              <Card className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">روش پرداخت</h2>

                <Tabs value={paymentMethod} onValueChange={setPaymentMethod} className="mb-8">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="bank">درگاه بانکی</TabsTrigger>
                    <TabsTrigger value="wallet">کیف پول</TabsTrigger>
                    <TabsTrigger value="installment">اقساطی</TabsTrigger>
                  </TabsList>

                  <TabsContent value="bank" className="space-y-4 mt-6">
                    <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-3 mb-3">
                        <CreditCard className="w-5 h-5 text-blue-600" />
                        <span className="font-semibold text-slate-900">درگاه بانکی ایرانی</span>
                      </div>
                      <p className="text-sm text-slate-600">
                        پرداخت امن از طریق درگاه‌های بانکی معتبر ایران
                      </p>
                    </div>
                    <div className="space-y-3">
                      <div>
                        <label className="block text-sm font-medium text-slate-900 mb-2">
                          شماره کارت
                        </label>
                        <Input placeholder="۶۲۱۹ ۸۶۱۰ ۰۰۰۰ ۰۰۰۰" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-900 mb-2">
                            تاریخ انقضا
                          </label>
                          <Input placeholder="MM/YY" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-900 mb-2">
                            CVV
                          </label>
                          <Input placeholder="۰۰۰" />
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="wallet" className="space-y-4 mt-6">
                    <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex items-center gap-3 mb-3">
                        <Wallet className="w-5 h-5 text-green-600" />
                        <span className="font-semibold text-slate-900">کیف پول</span>
                      </div>
                      <p className="text-sm text-slate-600 mb-3">
                        موجودی کیف پول: <span className="font-semibold">۵۰۰,۰۰۰ تومان</span>
                      </p>
                      <p className="text-sm text-slate-600">
                        پرداخت از موجودی کیف پول شما
                      </p>
                    </div>
                  </TabsContent>

                  <TabsContent value="installment" className="space-y-4 mt-6">
                    <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
                      <span className="font-semibold text-slate-900">پرداخت اقساطی</span>
                      <p className="text-sm text-slate-600 mt-2">
                        ۳ قسط بدون سود
                      </p>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between p-2 bg-slate-50 rounded">
                        <span>قسط ۱</span>
                        <span className="font-semibold">{Math.round(finalPrice / 3).toLocaleString()} تومان</span>
                      </div>
                      <div className="flex justify-between p-2 bg-slate-50 rounded">
                        <span>قسط ۲</span>
                        <span className="font-semibold">{Math.round(finalPrice / 3).toLocaleString()} تومان</span>
                      </div>
                      <div className="flex justify-between p-2 bg-slate-50 rounded">
                        <span>قسط ۳</span>
                        <span className="font-semibold">{Math.round(finalPrice / 3).toLocaleString()} تومان</span>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>

                <Button
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => setStep('success')}
                >
                  تایید و پرداخت
                </Button>
              </Card>
            )}

            {step === 'success' && (
              <Card className="p-12 text-center">
                <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-slate-900 mb-2">پرداخت موفق!</h2>
                <p className="text-slate-600 mb-8">
                  سفارش شما با موفقیت ثبت شد. اکنون می‌توانید دوره را شروع کنید.
                </p>
                <div className="bg-slate-50 p-6 rounded-lg mb-8 text-right">
                  <p className="text-sm text-slate-600 mb-2">شماره فاکتور</p>
                  <p className="text-2xl font-bold text-slate-900">FAC-۲۰۲۵-۰۰۱۲۳۴</p>
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  شروع دوره
                </Button>
              </Card>
            )}
          </div>

          {/* Sidebar - Order Summary */}
          <div>
            <Card className="p-6 sticky top-20">
              <h3 className="text-lg font-bold text-slate-900 mb-6">خلاصه سفارش</h3>

              <div className="space-y-4 mb-6 pb-6 border-b border-slate-200">
                <div className="flex justify-between">
                  <span className="text-slate-600">{course.title}</span>
                  <span className="font-semibold">{course.price.toLocaleString()} تومان</span>
                </div>
              </div>

              {step === 'payment' && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-slate-900 mb-2">
                    کد تخفیف
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="کد تخفیف را وارد کنید"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={applyCoupon}
                      className="border-slate-300"
                    >
                      <Percent className="w-4 h-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-slate-500 mt-2">
                    کد‌های نمونه: FANIYAR20 (۲۰%)، STUDENT10 (۱۰%)
                  </p>
                </div>
              )}

              {discount > 0 && (
                <div className="mb-4 p-3 bg-green-50 rounded-lg border border-green-200">
                  <div className="flex justify-between text-sm">
                    <span className="text-green-700">تخفیف ({Math.round(discount * 100)}%)</span>
                    <span className="font-semibold text-green-700">
                      -{Math.round(course.price * discount).toLocaleString()} تومان
                    </span>
                  </div>
                </div>
              )}

              <div className="space-y-3 mb-6 pb-6 border-b border-slate-200">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">جمع</span>
                  <span className="font-semibold">{course.price.toLocaleString()} تومان</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">تخفیف</span>
                    <span className="font-semibold text-red-600">
                      -{Math.round(course.price * discount).toLocaleString()} تومان
                    </span>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-center mb-6">
                <span className="font-semibold text-slate-900">مبلغ نهایی</span>
                <span className="text-2xl font-bold text-blue-600">
                  {Math.round(finalPrice).toLocaleString()} تومان
                </span>
              </div>

              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white" disabled={step === 'success'}>
                {step === 'success' ? 'پرداخت شده' : 'ادامه'}
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
