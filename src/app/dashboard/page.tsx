
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { readDb } from '@/lib/db';
import { ArrowUpRight, DollarSign, FolderKanban, UserCheck, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';


export default async function DashboardPage() {
  const db = await readDb();
  const projects = db.projects.slice(0, 4);
  const user = db.user;
  const activeProjectsCount = db.projects.filter((p: any) => p.status === 'active').length;
  const pendingProjectsCount = db.projects.filter((p: any) => p.status === 'pending').length;

  const isKycVerified = user.kycStatus === 'completed';


  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-start">
        <h1 className="text-3xl font-bold tracking-tight">داشبورد</h1>
        <div className="text-sm text-muted-foreground">نقش شما: <span className="font-semibold text-primary">{user.role}</span></div>
      </div>

       {!isKycVerified && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>احراز هویت لازم است!</AlertTitle>
          <AlertDescription>
            برای دسترسی به تمام امکانات و شروع فعالیت در ضمانو، لطفاً ابتدا فرایند احراز هویت خود را تکمیل کنید.
            <Button asChild className="mr-4 mt-2 sm:mt-0">
              <Link href="/dashboard/kyc">رفتن به صفحه احراز هویت</Link>
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">موجودی کیف پول</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{new Intl.NumberFormat('fa-IR').format(user.balance || 0)} تومان</div>
            <p className="text-xs text-muted-foreground">+۲۰.۱٪ از ماه گذشته</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">پروژه‌های فعال</CardTitle>
            <FolderKanban className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeProjectsCount}</div>
            {user.role === 'کارفرما' ? (
                <p className="text-xs text-muted-foreground">{pendingProjectsCount} پروژه در انتظار تایید مجری</p>
            ) : (
                 <p className="text-xs text-muted-foreground">{pendingProjectsCount} پروژه در انتظار تایید شما</p>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">وضعیت احراز هویت</CardTitle>
            <UserCheck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold flex items-center gap-2">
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
            </div>
            <p className="text-xs text-muted-foreground">
                 {user.kycStatus === 'completed' ? 'اطلاعات شما با موفقیت تایید شد.' : 'برای فعالیت باید احراز هویت شوید.'}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center">
            <div className="grid gap-2">
                <CardTitle>پروژه‌های اخیر</CardTitle>
                <CardDescription>لیست پروژه‌های اخیر شما.</CardDescription>
            </div>
            <Button asChild size="sm" className="mr-auto gap-1">
                <Link href="/dashboard/projects">
                    مشاهده همه
                    <ArrowUpRight className="h-4 w-4" />
                </Link>
            </Button>
        </CardHeader>
        <CardContent>
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>پروژه</TableHead>
                    <TableHead className="hidden sm:table-cell">{user.role === 'کارفرما' ? 'مجری' : 'کارفرما'}</TableHead>
                    <TableHead className="hidden md:table-cell">مبلغ</TableHead>
                    <TableHead>وضعیت</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {projects.map((project: any) => (
                    <TableRow key={project.id}>
                        <TableCell><div className="font-medium">{project.title}</div></TableCell>
                        <TableCell className="hidden sm:table-cell">{project.client}</TableCell>
                        <TableCell className="hidden md:table-cell">{new Intl.NumberFormat('fa-IR').format(project.amount)} تومان</TableCell>
                        <TableCell>
                            <Badge variant={
                                project.status === 'active' ? 'secondary' : 
                                project.status === 'completed' ? 'default' : 'destructive'
                            } className={
                                project.status === 'completed' ? 'bg-green-500 text-white' : ''
                            }>
                                {project.status === 'active' && 'فعال'}
                                {project.status === 'completed' && 'تکمیل شده'}
                                {project.status === 'dispute' && 'در حال داوری'}
                                {project.status === 'pending' && 'در انتظار تایید'}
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
