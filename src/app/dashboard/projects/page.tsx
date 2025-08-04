
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FilePlus2, MoreHorizontal, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { readDb } from '@/lib/db';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const statusMap = {
    active: { label: 'فعال', variant: 'secondary', className: 'bg-blue-500 text-white' },
    completed: { label: 'تکمیل شده', variant: 'default', className: 'bg-green-500 text-white' },
    dispute: { label: 'در حال داوری', variant: 'destructive', className: '' },
    pending: { label: 'در انتظار تایید', variant: 'outline', className: 'border-yellow-500 text-yellow-500' },
} as const;

export default async function ProjectsPage() {
    const db = await readDb();
    const allProjects = db.projects;
    const { user } = db;
    const isKycVerified = user.kycStatus === 'completed';

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">پروژه‌های من</h1>
                {user.role === 'کارفرما' && (
                    <Button asChild disabled={!isKycVerified}>
                        <Link href="/dashboard/projects/new"><FilePlus2 className="ml-2 h-4 w-4" /> ایجاد پروژه جدید</Link>
                    </Button>
                )}
            </div>

            {!isKycVerified && user.role === 'کارفرما' && (
                 <Alert variant="default" className="border-blue-500">
                    <AlertCircle className="h-4 w-4 text-blue-600" />
                    <AlertTitle className="text-blue-800">تکمیل احراز هویت</AlertTitle>
                    <AlertDescription className="text-blue-700">
                        برای ایجاد پروژه جدید، ابتدا باید فرآیند احراز هویت خود را تکمیل کنید. 
                        <Link href="/dashboard/kyc" className="font-bold underline mr-2">رفتن به صفحه احراز هویت</Link>
                    </AlertDescription>
                </Alert>
            )}
            
            <Tabs defaultValue="all">
                <TabsList>
                    <TabsTrigger value="all">همه</TabsTrigger>
                    <TabsTrigger value="active">فعال</TabsTrigger>
                    <TabsTrigger value="pending">در انتظار تایید</TabsTrigger>
                    <TabsTrigger value="completed">تکمیل شده</TabsTrigger>
                    <TabsTrigger value="dispute">در حال داوری</TabsTrigger>
                </TabsList>
                <TabsContent value="all">
                    <ProjectTable projects={allProjects} role={user.role} />
                </TabsContent>
                <TabsContent value="active">
                    <ProjectTable projects={allProjects.filter((p: any) => p.status === 'active')} role={user.role} />
                </TabsContent>
                 <TabsContent value="pending">
                    <ProjectTable projects={allProjects.filter((p: any) => p.status === 'pending')} role={user.role} />
                </TabsContent>
                 <TabsContent value="completed">
                    <ProjectTable projects={allProjects.filter((p: any) => p.status === 'completed')} role={user.role} />
                </TabsContent>
                 <TabsContent value="dispute">
                    <ProjectTable projects={allProjects.filter((p: any) => p.status === 'dispute')} role={user.role} />
                </TabsContent>
            </Tabs>
        </div>
    );
}

function ProjectTable({ projects, role }: { projects: any[], role: string }) {
    return (
        <Card>
            <CardContent className="pt-6">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>عنوان پروژه</TableHead>
                            <TableHead>نقش شما</TableHead>
                            <TableHead>{role === 'کارفرما' ? 'مجری' : 'کارفرما'}</TableHead>
                            <TableHead>مبلغ</TableHead>
                            <TableHead>وضعیت</TableHead>
                            <TableHead><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {projects.length > 0 ? projects.map((project) => {
                            const statusInfo = statusMap[project.status as keyof typeof statusMap];
                            return (
                                <TableRow key={project.id}>
                                    <TableCell className="font-medium">{project.title}</TableCell>
                                    <TableCell>{project.role}</TableCell>
                                    <TableCell>{project.role === 'کارفرما' ? project.freelancerIdentity : 'نام کارفرما'}</TableCell>
                                    <TableCell>{new Intl.NumberFormat('fa-IR').format(project.amount)} تومان</TableCell>
                                    <TableCell>
                                        <Badge variant={statusInfo.variant} className={statusInfo.className}>{statusInfo.label}</Badge>
                                    </TableCell>
                                     <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button aria-haspopup="true" size="icon" variant="ghost">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                    <span className="sr-only">Toggle menu</span>
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                {role === 'مجری' && project.status === 'pending' && <DropdownMenuItem>قبول پروژه</DropdownMenuItem>}
                                                <DropdownMenuItem>مشاهده جزئیات</DropdownMenuItem>
                                                <DropdownMenuItem>ورود به صفحه چت</DropdownMenuItem>
                                                <DropdownMenuItem asChild>
                                                    <Link href="/dashboard/dispute" className="text-red-500 focus:text-red-500 w-full">درخواست داوری</Link>
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            )
                        }) : (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center h-24">
                                    پروژه‌ای در این دسته یافت نشد.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
