
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { disputeSchema } from '@/lib/schemas';
import type { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { suggestMediatorAction } from '@/app/actions';
import { useState } from 'react';
import type { SuggestMediatorOutput } from '@/ai/flows/suggest-mediator';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Sparkles, Bot } from 'lucide-react';

type DisputeFormValues = z.infer<typeof disputeSchema>;

export function DisputeForm() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SuggestMediatorOutput | null>(null);

  const form = useForm<DisputeFormValues>({
    resolver: zodResolver(disputeSchema),
    defaultValues: {
      disputeDetails: '',
      clientPreferences: '',
      freelancerPreferences: '',
    },
  });

  async function onSubmit(data: DisputeFormValues) {
    setLoading(true);
    setResult(null);
    try {
      const aiResult = await suggestMediatorAction(data);
      setResult(aiResult);
      toast({
        title: 'پیشنهاد داور آماده شد',
        description: 'پیشنهاد ما بر اساس تحلیل هوشمند اطلاعات شما آماده است.',
        variant: 'default',
        className: 'bg-green-500 text-white'
      });
    } catch (error) {
      toast({
        title: 'خطا در ارتباط با سرور',
        description: 'متاسفانه مشکلی در دریافت پیشنهاد داور پیش آمد. لطفا دوباره تلاش کنید.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
            <CardTitle>فرم درخواست داوری</CardTitle>
            <CardDescription>جزئیات اختلاف را برای دریافت پیشنهاد داور هوشمند وارد کنید.</CardDescription>
        </CardHeader>
        <CardContent>
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                control={form.control}
                name="disputeDetails"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>جزئیات کامل اختلاف</FormLabel>
                    <FormControl>
                        <Textarea placeholder="شرح کامل پروژه، مشکلات پیش آمده، و ارتباطات رد و بدل شده را اینجا بنویسید." rows={8} {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="clientPreferences"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>ترجیحات کارفرما (اختیاری)</FormLabel>
                    <FormControl>
                        <Input placeholder="مثلا: تخصص در زمینه کپی رایت" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="freelancerPreferences"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>ترجیحات مجری (اختیاری)</FormLabel>
                    <FormControl>
                        <Input placeholder="مثلا: تجربه در پروژه‌های نرم‌افزاری" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />

                <Button type="submit" size="lg" disabled={loading}>
                    {loading ? (
                        <>
                            <Bot className="ml-2 h-5 w-5 animate-spin" />
                            در حال تحلیل...
                        </>
                    ) : (
                         <>
                            <Sparkles className="ml-2 h-5 w-5" />
                            دریافت پیشنهاد داور
                        </>
                    )}
                </Button>
            </form>
            </Form>
        </CardContent>
      </Card>
      
      <div className="space-y-4">
        <h2 className="text-2xl font-bold flex items-center gap-2"><Sparkles className='text-primary' /> پیشنهاد هوشمند داور</h2>
        {loading && (
             <Card className="animate-pulse">
                <CardHeader>
                    <div className="h-6 bg-muted rounded w-3/4"></div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="h-4 bg-muted rounded w-full"></div>
                    <div className="h-4 bg-muted rounded w-5/6"></div>
                    <div className="h-4 bg-muted rounded w-full"></div>
                </CardContent>
            </Card>
        )}
        {result && (
            <Card className="bg-primary/5 border-primary">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Bot className="w-6 h-6" />
                        پیشنهاد ما: {result.mediatorSuggestion}
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="font-semibold">دلیل پیشنهاد:</p>
                    <p className="text-muted-foreground">{result.reasoning}</p>
                    <Button className="mt-4">انتخاب این داور و شروع فرآیند</Button>
                </CardContent>
            </Card>
        )}
        {!loading && !result && (
            <Card className="flex flex-col items-center justify-center text-center p-8 h-full">
                <CardHeader>
                    <div className="mx-auto bg-muted rounded-full p-4">
                        <Bot className="h-12 w-12 text-muted-foreground" />
                    </div>
                    <CardTitle className="mt-4">نتیجه تحلیل اینجا نمایش داده می‌شود</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">
                        پس از تکمیل فرم و کلیک بر روی دکمه، سیستم هوشمند ما بهترین داور را بر اساس اطلاعات ورودی به شما پیشنهاد خواهد داد.
                    </p>
                </CardContent>
            </Card>
        )}
      </div>

    </div>
  );
}
