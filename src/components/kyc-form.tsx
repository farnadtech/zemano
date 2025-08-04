'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { kycSchema } from '@/lib/schemas';
import type { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { submitKycAction } from '@/app/actions';

type KycFormValues = z.infer<typeof kycSchema>;

const fileToDataUrl = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
};

export function KycForm() {
  const { toast } = useToast();
  const form = useForm<KycFormValues>({
    resolver: zodResolver(kycSchema),
    defaultValues: {
      fullName: '',
      nationalId: '',
      mobile: '',
      birthDate: '',
      province: '',
      city: '',
      idCardImage: '',
      selfieImage: '',
    },
  });

  async function onSubmit(data: KycFormValues) {
    const result = await submitKycAction(data);
    if (result.success) {
        toast({
            title: 'اطلاعات ارسال شد',
            description: 'اطلاعات شما برای بررسی ارسال شد. نتیجه از طریق پیامک به شما اطلاع داده خواهد شد.',
            variant: 'default',
            className: 'bg-green-500 text-white'
        });
        form.reset();
    } else {
        toast({
            title: 'خطا در ارسال اطلاعات',
            description: result.error,
            variant: 'destructive',
        });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>نام و نام خانوادگی</FormLabel>
                  <FormControl>
                    <Input placeholder="مثلا: علی محمدی" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="nationalId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>کد ملی</FormLabel>
                  <FormControl>
                    <Input placeholder="۱۲۳۴۵۶۷۸۹۰" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="mobile"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>شماره موبایل</FormLabel>
                  <FormControl>
                    <Input placeholder="۰۹۱۲۳۴۵۶۷۸۹" {...field} />
                  </FormControl>
                  <FormDescription>کد تایید به این شماره ارسال می‌شود.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="birthDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>تاریخ تولد</FormLabel>
                  <FormControl>
                    <Input placeholder="مثلا: ۱۳۷۰/۰۱/۰۱" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="province"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>استان</FormLabel>
                  <FormControl>
                    <Input placeholder="مثلا: تهران" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>شهر</FormLabel>
                  <FormControl>
                    <Input placeholder="مثلا: تهران" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
                control={form.control}
                name="idCardImage"
                render={({ field: { onChange, value, ...rest } }) => (
                    <FormItem>
                        <FormLabel>تصویر کارت ملی</FormLabel>
                        <FormControl>
                            <Input 
                                type="file" 
                                accept="image/*"
                                onChange={async (e) => {
                                    if (e.target.files && e.target.files[0]) {
                                        const dataUrl = await fileToDataUrl(e.target.files[0]);
                                        onChange(dataUrl);
                                    }
                                }}
                                {...rest}
                            />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <FormField
                control={form.control}
                name="selfieImage"
                render={({ field: { onChange, value, ...rest } }) => (
                     <FormItem>
                        <FormLabel>تصویر سلفی به همراه کارت ملی</FormLabel>
                        <FormControl>
                            <Input 
                                type="file" 
                                accept="image/*"
                                onChange={async (e) => {
                                     if (e.target.files && e.target.files[0]) {
                                        const dataUrl = await fileToDataUrl(e.target.files[0]);
                                        onChange(dataUrl);
                                    }
                                }}
                                {...rest}
                             />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />
        </div>

        <Button type="submit" size="lg" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? 'در حال ارسال...' : 'ارسال اطلاعات و شروع فرایند تایید'}
        </Button>
      </form>
    </Form>
  );
}
