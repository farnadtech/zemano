
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '@/lib/schemas';
import type { z } from 'zod';
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { loginUserAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm() {
    const { toast } = useToast();
    const [isLoading, setIsLoading] = useState(false);
    
    const form = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: '',
        },
    });

    async function onSubmit(data: LoginFormValues) {
        setIsLoading(true);
        const result = await loginUserAction(data);
        if (result?.error) {
            toast({
                title: 'خطا در ورود',
                description: result.error,
                variant: 'destructive',
            });
        }
        setIsLoading(false);
    }

  return (
    <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
            <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>ایمیل</FormLabel>
                        <FormControl>
                            <Input
                                type="email"
                                placeholder="m@example.com"
                                dir="ltr"
                                {...field}
                            />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                     <FormItem>
                        <div className="flex items-center">
                            <Label htmlFor="password">رمز عبور</Label>
                            <Link href="#" className="mr-auto inline-block text-sm underline">
                            رمز خود را فراموش کرده‌اید؟
                            </Link>
                        </div>
                        <FormControl>
                           <Input type="password" dir="ltr" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            
            <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "در حال ورود..." : "ورود"}
            </Button>
            <Button variant="outline" className="w-full">
              ورود با گوگل
            </Button>
             <div className="mt-4 text-center text-sm">
                حساب کاربری ندارید؟{" "}
                <Link href="/register" className="underline">
                ثبت نام
                </Link>
            </div>
        </form>
    </Form>
  )
}
