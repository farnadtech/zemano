'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Check, X } from 'lucide-react';
import { manageKycAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

interface KycActionsProps {
    userId: string;
}

export function KycActions({ userId }: KycActionsProps) {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState<'approve' | 'reject' | null>(null);

    const handleAction = async (status: 'completed' | 'rejected') => {
        setIsLoading(status === 'completed' ? 'approve' : 'reject');
        const result = await manageKycAction(userId, status);
        if (result.success) {
            toast({
                title: 'موفق',
                description: `وضعیت احراز هویت کاربر با موفقیت به "${status === 'completed' ? 'تایید شده' : 'رد شده'}" تغییر کرد.`,
                className: 'bg-green-500 text-white',
            });
        } else {
            toast({
                title: 'خطا',
                description: result.error,
                variant: 'destructive',
            });
        }
        setIsLoading(null);
    }

    return (
        <div className="flex gap-2">
            <Button 
                size="sm" 
                variant="outline" 
                className="border-green-500 text-green-600 hover:bg-green-50 hover:text-green-700"
                onClick={() => handleAction('completed')}
                disabled={!!isLoading}
            >
                {isLoading === 'approve' ? '...' : <Check className="h-4 w-4" />}
                <span className="mr-1">تایید</span>
            </Button>
            <Button 
                size="sm" 
                variant="destructive"
                onClick={() => handleAction('rejected')}
                disabled={!!isLoading}
            >
                 {isLoading === 'reject' ? '...' : <X className="h-4 w-4" />}
                <span className="mr-1">رد</span>
            </Button>
        </div>
    )
}
