
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { newUserSchema } from '@/lib/schemas';
import type { z } from 'zod';
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { ShieldCheck } from "lucide-react"
import Link from "next/link"
import { registerUserAction } from '../actions';
import { useToast } from '@/hooks/use-toast';


type RegisterFormValues = z.infer<typeof newUserSchema>;

export default function RegisterPage() {
    const { toast } = useToast();
    const form = useForm<RegisterFormValues>({
        resolver: zodResolver(newUserSchema),
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            password: '',
            role: 'کارفرما',
        },
    });

    async function onSubmit(data: RegisterFormValues) {
        const result = await registerUserAction(data);
        if (result?.error) {
            toast({
                title: 'خطا',
                description: result.error,
                variant: 'destructive',
            });
        }
    }

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
        <Card className="mx-auto max-w-sm w-full">
            <CardHeader className="text-center">
                <Link href="/" className="flex items-center gap-2 justify-center mb-4">
                        <ShieldCheck className="h-8 w-8 text-primary" />
                        <span className="text-2xl font-bold">ضمانو</span>
                </Link>
                <CardTitle className="text-2xl">ایجاد حساب کاربری</CardTitle>
                <CardDescription>
                    برای شروع، اطلاعات خود را وارد کنید
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                             <FormField
                                control={form.control}
                                name="firstName"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>نام</FormLabel>
                                    <FormControl>
                                        <Input placeholder="علی" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                               <FormField
                                control={form.control}
                                name="lastName"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>نام خانوادگی</FormLabel>
                                    <FormControl>
                                        <Input placeholder="محمدی" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                    </FormItem>
                                )}
                                />
                        </div>
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>ایمیل</FormLabel>
                                <FormControl>
                                    <Input dir="ltr" placeholder="m@example.com" {...field} />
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
                                <FormLabel>رمز عبور</FormLabel>
                                <FormControl>
                                    <Input dir="ltr" type="password" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="role"
                            render={({ field }) => (
                                <FormItem className="space-y-3">
                                <FormLabel>نوع حساب کاربری شما چیست؟</FormLabel>
                                <FormControl>
                                    <RadioGroup
                                    onValueChange={field.onChange}
                                    defaultValue={field.value}
                                    className="flex space-x-4 space-x-reverse"
                                    >
                                    <FormItem className="flex items-center space-x-2 space-x-reverse">
                                        <FormControl>
                                        <RadioGroupItem value="کارفرما" id="r1" />
                                        </FormControl>
                                        <Label htmlFor="r1">کارفرما (دنبال مجری می‌گردم)</Label>
                                    </FormItem>
                                    <FormItem className="flex items-center space-x-2 space-x-reverse">
                                        <FormControl>
                                        <RadioGroupItem value="مجری" id="r2" />
                                        </FormControl>
                                        <Label htmlFor="r2">مجری (می‌خواهم پروژه بگیرم)</Label>
                                    </FormItem>
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                            {form.formState.isSubmitting ? 'در حال ایجاد...' : 'ایجاد حساب'}
                        </Button>
                    </form>
                </Form>
                <div className="mt-4 text-center text-sm">
                    قبلا ثبت نام کرده‌اید؟{" "}
                    <Link href="/login" className="underline">
                        ورود
                    </Link>
                </div>
            </CardContent>
        </Card>
    </div>
  )
}
