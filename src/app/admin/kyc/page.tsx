import { readDb } from '@/lib/db';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Eye } from 'lucide-react';
import { KycActions } from '@/components/kyc-actions';

export default async function AdminKycPage() {
    const { allUsersForAdmin } = await readDb();
    const pendingKycUsers = allUsersForAdmin.filter(user => user.kycStatus === 'pending');

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>بررسی احراز هویت (KYC)</CardTitle>
                    <CardDescription>لیست کاربرانی که منتظر تایید احراز هویت هستند.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>نام کاربر</TableHead>
                                <TableHead>ایمیل</TableHead>
                                <TableHead>تاریخ ارسال</TableHead>
                                <TableHead>عملیات</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {pendingKycUsers.length > 0 ? pendingKycUsers.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell className="font-medium">{user.kycData?.fullName || `${user.firstName} ${user.lastName}`}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>{user.createdAt ? new Date(user.createdAt).toLocaleDateString('fa-IR') : '-'}</TableCell>
                                    <TableCell className="flex gap-2">
                                        <Button asChild variant="outline" size="sm">
                                            <Link href={`/admin/kyc/${user.id}`}>
                                                <Eye className="ml-2 h-4 w-4" />
                                                مشاهده و بررسی
                                            </Link>
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center h-24">
                                        هیچ درخواست در حال بررسی یافت نشد.
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
