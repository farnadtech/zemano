
'use client';

import { useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { newProjectSchema } from '@/lib/schemas';
import type { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { CalendarIcon, PlusCircle, Trash2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Calendar } from './ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns-jalali';
import { createProjectAction } from '@/app/actions';
import { useRouter } from 'next/navigation';

type NewProjectFormValues = z.infer<typeof newProjectSchema>;

export function NewProjectForm() {
  const { toast } = useToast();
  const router = useRouter();
  const form = useForm<NewProjectFormValues>({
    resolver: zodResolver(newProjectSchema),
    defaultValues: {
      title: '',
      description: '',
      freelancerIdentity: '',
      milestones: [{ description: '', amount: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'milestones',
  });

  const totalAmount = form.watch('milestones').reduce((acc, milestone) => acc + (milestone.amount || 0), 0);

  async function onSubmit(data: NewProjectFormValues) {
    const result = await createProjectAction(data);
    
    if (result.success) {
        toast({
            title: 'پروژه با موفقیت ایجاد شد',
            description: 'لینک دعوت برای مجری ارسال شد. پس از تایید ایشان، پروژه فعال خواهد شد.',
            variant: 'default',
            className: 'bg-green-500 text-white'
        });
        router.push('/dashboard/projects');
    } else {
        toast({
            title: 'خطا در ایجاد پروژه',
            description: result.error || 'مشکلی در ایجاد پروژه پیش آمد.',
            variant: 'destructive',
        });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
            <CardHeader><CardTitle>۱. اطلاعات اصلی پروژه</CardTitle></CardHeader>
            <CardContent className="space-y-4">
                <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>عنوان پروژه</FormLabel>
                    <FormControl>
                        <Input placeholder="مثلا: طراحی لوگو برای کافه هنر" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>توضیحات کامل پروژه</FormLabel>
                    <FormControl>
                        <Textarea placeholder="جزئیات کامل پروژه، نیازمندی‌ها، و خروجی‌های مورد انتظار را شرح دهید." rows={5} {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                    control={form.control}
                    name="deadline"
                    render={({ field }) => (
                        <FormItem className="flex flex-col">
                        <FormLabel>ددلاین پروژه</FormLabel>
                        <Popover>
                            <PopoverTrigger asChild>
                            <FormControl>
                                <Button
                                variant={"outline"}
                                className={cn(
                                    "w-full pl-3 text-right font-normal",
                                    !field.value && "text-muted-foreground"
                                )}
                                >
                                {field.value ? (
                                    format(field.value, 'PPP')
                                ) : (
                                    <span>یک تاریخ انتخاب کنید</span>
                                )}
                                <CalendarIcon className="mr-auto h-4 w-4 opacity-50" />
                                </Button>
                            </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) =>
                                date < new Date() || date < new Date("1900-01-01")
                                }
                                initialFocus
                            />
                            </PopoverContent>
                        </Popover>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                     <FormField
                        control={form.control}
                        name="freelancerIdentity"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>دعوت از مجری</FormLabel>
                            <FormControl>
                                <Input placeholder="ایمیل یا شماره موبایل مجری" {...field} />
                            </FormControl>
                             <FormDescription>لینک دعوت به این آدرس ارسال می‌شود.</FormDescription>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                </div>
            </CardContent>
        </Card>

        <Card>
             <CardHeader>
                <CardTitle>۲. مراحل پرداخت (Milestones)</CardTitle>
                <FormDescription>پروژه را به مراحل کوچکتر با مبلغ مشخص تقسیم کنید.</FormDescription>
             </CardHeader>
            <CardContent className="space-y-4">
                {fields.map((field, index) => (
                <div key={field.id} className="flex flex-col md:flex-row items-start gap-4 border rounded-lg p-4 relative">
                    <span className="absolute -top-3 -right-3 bg-primary text-primary-foreground rounded-full h-7 w-7 flex items-center justify-center text-sm font-bold">{index + 1}</span>
                    <FormField
                        control={form.control}
                        name={`milestones.${index}.description`}
                        render={({ field }) => (
                            <FormItem className="flex-grow w-full">
                            <FormLabel>شرح مرحله</FormLabel>
                            <FormControl>
                                <Textarea placeholder="مثلا: تحویل طرح اولیه وایرفریم‌ها" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name={`milestones.${index}.amount`}
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>مبلغ (تومان)</FormLabel>
                            <FormControl>
                                <Input type="number" placeholder="مثلا: ۵۰۰۰۰۰" {...field} 
                                 onChange={e => field.onChange(parseInt(e.target.value, 10) || 0)}
                                />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="button" variant="destructive" size="icon" className="mt-auto" onClick={() => remove(index)}>
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
                ))}
                <Button type="button" variant="outline" onClick={() => append({ description: '', amount: 0 })}>
                    <PlusCircle className="ml-2 h-4 w-4" />
                    افزودن مرحله جدید
                </Button>
            </CardContent>
        </Card>

        <div className="sticky bottom-0 bg-background/80 backdrop-blur-sm py-4 border-t">
            <div className="flex justify-between items-center">
                <div>
                    <span className="font-bold text-lg">مبلغ کل پروژه: </span>
                    <span className="text-xl font-bold text-primary">{new Intl.NumberFormat('fa-IR').format(totalAmount)} تومان</span>
                </div>
                <Button type="submit" size="lg" disabled={form.formState.isSubmitting}>
                    {form.formState.isSubmitting ? 'در حال ایجاد...' : 'ایجاد پروژه و پرداخت'}
                </Button>
            </div>
        </div>
      </form>
    </Form>
  );
}
