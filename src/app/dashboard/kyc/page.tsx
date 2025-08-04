
'use client';

import { KycForm } from '@/components/kyc-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { CheckCircle, Clock, Terminal, ShieldX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function KycPage() {
    // State to hold the user's KYC status
    const [kycStatus, setKycStatus] = useState<'completed' | 'pending' | 'rejected' | 'none' | null>(null);

    useEffect(() => {
        const fetchStatus = async () => {
            try {
                const response = await fetch('/api/user-role');
                const data = await response.json();
                setKycStatus(data.kycStatus || 'none');
            } catch (error) {
                console.error("Failed to fetch kyc status", error);
                setKycStatus('none'); // Default to none on error
            }
        };

        fetchStatus();
    }, []);

    // Loading state
    if (kycStatus === null) {
        return (
            <div className="space-y-6">
                 <h1 className="text-3xl font-bold tracking-tight">احراز هویت (KYC)</h1>
                 <Alert>
                    <Clock className="h-4 w-4" />
                    <AlertTitle>در حال بارگذاری وضعیت...</AlertTitle>
                    <AlertDescription>
                        لطفا کمی صبر کنید.
                    </AlertDescription>
                </Alert>
            </div>
        )
    }

  return (
    <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">احراز هویت (KYC)</h1>
        
         {kycStatus === 'completed' && (
            <Alert variant="default" className="bg-green-50 border-green-200">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertTitle className="text-green-800">احراز هویت شما با موفقیت تکمیل شده است!</AlertTitle>
                <AlertDescription className="text-green-700">
                    شما به تمام امکانات پلتفرم دسترسی دارید. می‌توانید پروژه‌های جدید ایجاد کرده و درخواست برداشت وجه ثبت کنید.
                    <div className="mt-4">
                        <Button asChild>
                            <Link href="/dashboard/projects/new">ایجاد پروژه جدید</Link>
                        </Button>
                    </div>
                </AlertDescription>
            </Alert>
         )}

        {kycStatus === 'pending' && (
             <Alert variant="default" className="bg-yellow-50 border-yellow-200">
                <Clock className="h-4 w-4 text-yellow-600" />
                <AlertTitle className="text-yellow-800">اطلاعات شما در حال بررسی است.</AlertTitle>
                <AlertDescription className="text-yellow-700">
                    اطلاعات هویتی شما دریافت شده و در حال بررسی توسط کارشناسان ما است. نتیجه طی ۲۴ ساعت آینده به شما اطلاع داده خواهد شد.
                </AlertDescription>
            </Alert>
        )}

        {(kycStatus === 'none' || kycStatus === 'rejected') && (
            <>
                {kycStatus === 'rejected' && (
                     <Alert variant="destructive">
                        <ShieldX className="h-4 w-4" />
                        <AlertTitle>احراز هویت شما رد شد!</AlertTitle>
                        <AlertDescription>
                          اطلاعات ارسالی شما توسط کارشناسان ما بررسی و رد شد. لطفاً اطلاعات صحیح و مطابق با مدارک هویتی خود را دوباره ارسال کنید.
                        </AlertDescription>
                    </Alert>
                )}
                <Alert>
                    <Terminal className="h-4 w-4" />
                    <AlertTitle>توجه!</AlertTitle>
                    <AlertDescription>
                        برای استفاده کامل از امکانات پلتفرم، از جمله ایجاد پروژه و برداشت وجه، تکمیل فرایند احراز هویت الزامی است.
                    </AlertDescription>
                </Alert>

                <Card>
                    <CardHeader>
                    <CardTitle>فرم اطلاعات هویتی</CardTitle>
                    <CardDescription>
                        لطفاً اطلاعات زیر را با دقت و مطابق با اسناد هویتی خود تکمیل کنید.
                    </CardDescription>
                    </CardHeader>
                    <CardContent>
                    <KycForm />
                    </CardContent>
                </Card>
            </>
        )}
    </div>
  );
}
