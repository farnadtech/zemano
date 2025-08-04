import { getUserByIdForAdmin } from '@/lib/db';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Check, X } from 'lucide-react';
import { KycActions } from '@/components/kyc-actions';
import Image from 'next/image';

export default async function KycDetailPage({ params }: { params: { userId: string } }) {
    const user = await getUserByIdForAdmin(params.userId);

    if (!user || !user.kycData) {
        notFound();
    }

    const { kycData } = user;

    return (
        <div className="space-y-6">
            <Link href="/admin/kyc" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                <ArrowRight className="h-4 w-4" />
                بازگشت به لیست
            </Link>

            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold tracking-tight">
                    جزئیات احراز هویت: {kycData.fullName}
                </h1>
                 <div className="flex gap-2">
                   <KycActions userId={user.id} />
                </div>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>اطلاعات هویتی</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
                        <InfoItem label="نام و نام خانوادگی" value={kycData.fullName} />
                        <InfoItem label="کد ملی" value={kycData.nationalId} />
                        <InfoItem label="شماره موبایل" value={kycData.mobile} />
                        <InfoItem label="تاریخ تولد" value={kycData.birthDate} />
                        <InfoItem label="استان" value={kycData.province} />
                        <InfoItem label="شهر" value={kycData.city} />
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>مدارک ارسالی</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="font-semibold mb-2">تصویر کارت ملی</h3>
                        <div className="border rounded-md p-2">
                             <Image src={kycData.idCardImage} alt="National ID Card" width={400} height={250} className="rounded-md w-full object-contain" />
                        </div>
                    </div>
                    <div>
                        <h3 className="font-semibold mb-2">تصویر سلفی به همراه کارت ملی</h3>
                         <div className="border rounded-md p-2">
                            <Image src={kycData.selfieImage} alt="Selfie with ID Card" width={400} height={250} className="rounded-md w-full object-contain" />
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

function InfoItem({ label, value }: { label: string, value: string }) {
    return (
        <div className="flex flex-col gap-1">
            <span className="text-muted-foreground">{label}</span>
            <span className="font-semibold">{value}</span>
        </div>
    )
}
