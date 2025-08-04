'use client';

import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowDownToLine, PlusCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { depositAction, withdrawAction } from '@/app/actions';
import Link from 'next/link';

interface WalletActionsProps {
  kycStatus: 'completed' | 'pending' | 'none';
}

export function WalletActions({ kycStatus }: WalletActionsProps) {
  const { toast } = useToast();
  const [depositAmount, setDepositAmount] = useState(100000);
  const [withdrawAmount, setWithdrawAmount] = useState(50000);
  const [isDepositLoading, setIsDepositLoading] = useState(false);
  const [isWithdrawLoading, setIsWithdrawLoading] = useState(false);

  const handleDeposit = async () => {
    setIsDepositLoading(true);
    const result = await depositAction(depositAmount);
    if (result.success) {
      toast({
        title: 'موفق',
        description: 'موجودی با موفقیت افزایش یافت.',
        className: 'bg-green-500 text-white',
      });
    } else {
      toast({
        title: 'خطا',
        description: result.error,
        variant: 'destructive',
      });
    }
    setIsDepositLoading(false);
  };

  const handleWithdraw = async () => {
    setIsWithdrawLoading(true);
    const result = await withdrawAction(withdrawAmount);
    if (result.success) {
      toast({
        title: 'موفق',
        description: 'درخواست برداشت شما ثبت شد و در حال بررسی است.',
        className: 'bg-green-500 text-white',
      });
    } else {
      toast({
        title: 'خطا',
        description: result.error,
        variant: 'destructive',
      });
    }
    setIsWithdrawLoading(false);
  };

  const isWithdrawDisabled = kycStatus !== 'completed';

  return (
    <div className="flex gap-2">
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="outline" disabled={isWithdrawDisabled} title={isWithdrawDisabled ? "برای برداشت وجه باید احراز هویت شوید" : ""}>
            <ArrowDownToLine className="ml-2 h-4 w-4" /> برداشت وجه
          </Button>
        </AlertDialogTrigger>
        {isWithdrawDisabled ? (
             <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>احراز هویت لازم است</AlertDialogTitle>
                    <AlertDialogDescription>
                        برای ثبت درخواست برداشت وجه، ابتدا باید فرایند احراز هویت خود را تکمیل کنید.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>بستن</AlertDialogCancel>
                    <AlertDialogAction asChild>
                       <Link href="/dashboard/kyc">رفتن به صفحه احراز هویت</Link>
                    </AlertDialogAction>
                </AlertDialogFooter>
             </AlertDialogContent>
        ) : (
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>درخواست برداشت وجه</AlertDialogTitle>
                    <AlertDialogDescription>
                        مبلغ مورد نظر برای برداشت را وارد کنید. این مبلغ پس از تایید به حساب بانکی شما واریز خواهد شد.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                        <Label htmlFor="withdraw-amount" className="text-right">مبلغ (تومان)</Label>
                        <Input
                            id="withdraw-amount"
                            type="number"
                            value={withdrawAmount}
                            onChange={(e) => setWithdrawAmount(Number(e.target.value))}
                            className="col-span-3"
                        />
                    </div>
                </div>
                <AlertDialogFooter>
                    <AlertDialogCancel>انصراف</AlertDialogCancel>
                    <AlertDialogAction onClick={handleWithdraw} disabled={isWithdrawLoading}>
                        {isWithdrawLoading ? "در حال ثبت..." : "ثبت درخواست"}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        )}
      </AlertDialog>

      <Dialog>
        <DialogTrigger asChild>
          <Button>
            <PlusCircle className="ml-2 h-4 w-4" /> افزایش موجودی
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>افزایش موجودی کیف پول</DialogTitle>
            <DialogDescription>
              مبلغ مورد نظر را برای شارژ کیف پول خود وارد کرده و سپس روی دکمه پرداخت کلیک کنید.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="deposit-amount" className="text-right">مبلغ (تومان)</Label>
              <Input
                id="deposit-amount"
                type="number"
                value={depositAmount}
                onChange={(e) => setDepositAmount(Number(e.target.value))}
                className="col-span-3"
              />
            </div>
            <div className="flex justify-end gap-2">
                {[100000, 500000, 1000000].map(amount => (
                    <Button key={amount} variant="outline" size="sm" onClick={() => setDepositAmount(amount)}>
                        {new Intl.NumberFormat('fa-IR').format(amount)}
                    </Button>
                ))}
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">انصراف</Button>
            </DialogClose>
            <DialogClose asChild>
                <Button onClick={handleDeposit} disabled={isDepositLoading}>
                    {isDepositLoading ? "در حال پرداخت..." : "پرداخت"}
                </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
