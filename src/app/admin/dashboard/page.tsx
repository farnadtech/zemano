import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { readDb } from '@/lib/db';
import { ArrowUpRight, DollarSign, FolderKanban, UserCheck, Users, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default async function AdminDashboardPage() {
  const { allUsersForAdmin, projects, transactions } = await readDb();

  const totalUsers = allUsersForAdmin.length;
  const totalProjects = projects.length;
  const pendingKycs = allUsersForAdmin.filter(u => u.kycStatus === 'pending').length;
  const totalBalance = allUsersForAdmin.reduce((acc, user) => acc + (user.balance || 0), 0);
  const recentUsers = allUsersForAdmin.slice(-5);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-start">
        <h1 className="text-3xl font-bold tracking-tight">داشبورد ادمین</h1>
      </div>

      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">کل کاربران</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalUsers}</div>
            <p className="text-xs text-muted-foreground">تعداد کل کاربران ثبت‌نام شده</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">کل پروژه‌ها</CardTitle>
            <FolderKanban className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProjects}</div>
             <p className="text-xs text-muted-foreground">تعداد کل پروژه‌های تعریف شده</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">احراز هویت‌های در انتظار</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingKycs}</div>
            <Link href="/admin/kyc" className="text-xs text-muted-foreground underline">مشاهده لیست</Link>
          </CardContent>
        </Card>
         <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">مجموع موجودی در سیستم</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{new Intl.NumberFormat('fa-IR').format(totalBalance)}</div>
             <p className="text-xs text-muted-foreground">مجموع موجودی کیف پول کاربران</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
                <CardTitle>کاربران اخیر</CardTitle>
                <CardDescription>لیست کاربرانی که اخیرا ثبت‌نام کرده‌اند.</CardDescription>
            </div>
            <Button asChild size="sm" className="mr-auto gap-1">
                <Link href="/admin/users">
                    مشاهده همه
                    <ArrowUpRight className="h-4 w-4" />
                </Link>
            </Button>
        </CardHeader>
        <CardContent>
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>نام</TableHead>
                    <TableHead className="hidden sm:table-cell">ایمیل</TableHead>
                    <TableHead className="hidden md:table-cell">نقش</TableHead>
                    <TableHead>وضعیت KYC</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {recentUsers.map((user: any) => (
                    <TableRow key={user.id}>
                        <TableCell><div className="font-medium">{user.firstName} {user.lastName}</div></TableCell>
                        <TableCell className="hidden sm:table-cell">{user.email}</TableCell>
                        <TableCell className="hidden md:table-cell">{user.role}</TableCell>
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
                    </TableRow>
                ))}
            </TableBody>
        </Table>
        </CardContent>
      </Card>
    </div>
  )
}
