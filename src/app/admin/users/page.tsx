import { readDb } from '@/lib/db';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Eye } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default async function AdminUsersPage() {
    const { allUsersForAdmin } = await readDb();

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>مدیریت کاربران</CardTitle>
                    <CardDescription>لیست تمام کاربران ثبت‌شده در سیستم.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>نام کاربر</TableHead>
                                <TableHead>ایمیل</TableHead>
                                <TableHead>نقش</TableHead>
                                <TableHead>موجودی (تومان)</TableHead>
                                <TableHead>وضعیت KYC</TableHead>
                                <TableHead><span className="sr-only">Actions</span></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {allUsersForAdmin.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell className="font-medium">{user.firstName} {user.lastName}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>
                                        <Badge variant={user.role === 'ادمین' ? 'destructive' : 'secondary'}>{user.role}</Badge>
                                    </TableCell>
                                    <TableCell>{new Intl.NumberFormat('fa-IR').format(user.balance || 0)}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={
                                            user.kycStatus === 'completed' ? 'border-green-500 text-green-600' :
                                            user.kycStatus === 'pending' ? 'border-yellow-500 text-yellow-600' :
                                            user.kycStatus === 'rejected' ? 'border-red-500 text-red-600' :
                                            'border-gray-500 text-gray-600'
                                        }>
                                            {user.kycStatus === 'completed' && 'تایید شده'}
                                            {user.kycStatus === 'pending' && 'در حال بررسی'}
                                            {user.kycStatus === 'rejected' && 'رد شده'}
                                            {user.kycStatus === 'none' && 'انجام نشده'}
                                        </Badge>
                                    </TableCell>
                                     <TableCell>
                                        {user.kycStatus === 'pending' && (
                                            <Button asChild variant="outline" size="sm">
                                                <Link href={`/admin/kyc/${user.id}`}>
                                                    <Eye className="ml-2 h-4 w-4" />
                                                    بررسی KYC
                                                </Link>
                                            </Button>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
