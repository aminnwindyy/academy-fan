'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Phone } from 'lucide-react';

export default function AuthPage() {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [activeTab, setActiveTab] = useState('login');

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length === 11) {
      setStep('otp');
    }
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('OTP verified:', otp);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-bold text-2xl">ف</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900">آکادمی فنیار</h1>
          <p className="text-slate-600 mt-2">آموزش مهندسی فنی درجه اول</p>
        </div>

        <Card className="p-8 shadow-lg">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login">ورود</TabsTrigger>
              <TabsTrigger value="signup">ثبت‌نام</TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="space-y-4">
              {step === 'phone' ? (
                <form onSubmit={handlePhoneSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">
                      شماره تلفن
                    </label>
                    <div className="relative">
                      <Phone className="absolute right-3 top-3 w-5 h-5 text-slate-400" />
                      <Input
                        type="tel"
                        placeholder="09xxxxxxxxx"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="pr-10 text-right"
                        maxLength={11}
                      />
                    </div>
                    <p className="text-xs text-slate-500 mt-1">شماره تلفن ۱۱ رقمی خود را وارد کنید</p>
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    disabled={phone.length !== 11}
                  >
                    ارسال کد تایید
                  </Button>
                </form>
              ) : (
                <form onSubmit={handleOtpSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">
                      کد تایید
                    </label>
                    <p className="text-sm text-slate-600 mb-3">
                      کد ۶ رقمی به شماره <span className="font-semibold">{phone}</span> ارسال شد
                    </p>
                    <Input
                      type="text"
                      placeholder="۰۰۰۰۰۰"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className="text-center text-2xl tracking-widest"
                      maxLength={6}
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    disabled={otp.length !== 6}
                  >
                    تایید و ورود
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setStep('phone');
                      setPhone('');
                      setOtp('');
                    }}
                  >
                    تغییر شماره تلفن
                  </Button>
                </form>
              )}
            </TabsContent>

            <TabsContent value="signup" className="space-y-4">
              {step === 'phone' ? (
                <form onSubmit={handlePhoneSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">
                      شماره تلفن
                    </label>
                    <div className="relative">
                      <Phone className="absolute right-3 top-3 w-5 h-5 text-slate-400" />
                      <Input
                        type="tel"
                        placeholder="09xxxxxxxxx"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="pr-10 text-right"
                        maxLength={11}
                      />
                    </div>
                    <p className="text-xs text-slate-500 mt-1">شماره تلفن ۱۱ رقمی خود را وارد کنید</p>
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    disabled={phone.length !== 11}
                  >
                    ارسال کد تایید
                  </Button>
                </form>
              ) : (
                <form onSubmit={handleOtpSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-900 mb-2">
                      کد تایید
                    </label>
                    <p className="text-sm text-slate-600 mb-3">
                      کد ۶ رقمی به شماره <span className="font-semibold">{phone}</span> ارسال شد
                    </p>
                    <Input
                      type="text"
                      placeholder="۰۰۰۰۰۰"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      className="text-center text-2xl tracking-widest"
                      maxLength={6}
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    disabled={otp.length !== 6}
                  >
                    تایید و ثبت‌نام
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setStep('phone');
                      setPhone('');
                      setOtp('');
                    }}
                  >
                    تغییر شماره تلفن
                  </Button>
                </form>
              )}
            </TabsContent>
          </Tabs>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-slate-500">یا</span>
            </div>
          </div>

          <Button variant="outline" className="w-full border-slate-300">
            ورود با گوگل
          </Button>
        </Card>

        <p className="text-center text-slate-600 text-sm mt-6">
          با ورود، شما شرایط استفاده و حریم خصوصی را می‌پذیرید
        </p>
      </div>
    </div>
  );
}
