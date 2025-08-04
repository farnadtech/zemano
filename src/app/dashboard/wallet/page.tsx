
import { WalletActions } from '@/components/wallet-actions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowDownToLine, ArrowUpFromLine } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { readDb } from '@/lib/db';

const statusMap = {
    completed: { label: 'موفق', className: 'bg-green-100 text-green-800' },
    pending: { label: 'در انتظار', className: 'bg-yellow-100 text-yellow-800' },
    failed: { label: 'ناموفق', className: 'bg-red-100 text-red-800' },
} as const;

const typeIconMap: { [key: string]: React.ReactNode } = {
    deposit: <ArrowUpFromLine className="text-green-500"/>,
    release: <ArrowDownToLine className="text-red-500"/>,
    withdraw: <ArrowDownToLine className="text-orange-500"/>,
    refund: <ArrowUpFromLine className="text-blue-500"/>,
}


export default async function WalletPage() {
    const db = await readDb();
    const { transactions, user } = db;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">کیف پول</h1>

            <Card>
                <CardHeader>
                    <CardTitle>موجودی حساب</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                        <p className="text-4xl font-bold">{new Intl.NumberFormat('fa-IR').format(user.balance)} <span className="text-lg font-normal">تومان</span></p>
                        <p className="text-muted-foreground">موجودی قابل برداشت: {new Intl.NumberFormat('fa-IR').format(user.balance)} تومان</p>
                    </div>
                    <WalletActions kycStatus={user.kycStatus} />
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>تاریخچه تراکنش‌ها</CardTitle>
                    <CardDescription>لیست آخرین تراکنش‌های شما.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[100px]">نوع</TableHead>
                                <TableHead>توضیحات</TableHead>
                                <TableHead>مبلغ (تومان)</TableHead>
                                <TableHead>تاریخ</TableHead>
                                <TableHead>وضعیت</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                             {transactions.length > 0 ? transactions.map((t: any) => {
                                const statusInfo = statusMap[t.status as keyof typeof statusMap];
                                const isPositive = t.amount > 0;
                                return (
                                <TableRow key={t.id}>
                                    <TableCell>
                                        {typeIconMap[t.type]}
                                    </TableCell>
                                    <TableCell>{t.description}</TableCell>
                                    <TableCell className={`font-mono ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                                        {isPositive ? '+' : ''} {new Intl.NumberFormat('fa-IR').format(t.amount)}
                                    </TableCell>
                                    <TableCell>{t.date}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className={statusInfo.className}>{statusInfo.label}</Badge>
                                    </TableCell>
                                </TableRow>
                                )}
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center h-24">
                                        تراکنشی یافت نشد.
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
