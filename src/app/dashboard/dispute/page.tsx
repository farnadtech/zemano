
import { DisputeForm } from '@/components/dispute-form';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { ShieldAlert } from 'lucide-react';

export default function DisputePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">حل اختلاف و داوری</h1>
      <Alert variant="destructive">
        <ShieldAlert className="h-4 w-4" />
        <AlertTitle>توجه</AlertTitle>
        <AlertDescription>
          شروع فرآیند داوری به معنای توقف پروژه و قفل شدن ارتباطات تا زمان صدور رای نهایی است. لطفا پیش از ثبت درخواست، از طریق پیام‌رسان داخلی برای حل مسالمت‌آمیز اختلاف تلاش کنید.
        </AlertDescription>
      </Alert>
      <DisputeForm />
    </div>
  );
}
