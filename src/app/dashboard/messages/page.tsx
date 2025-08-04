import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquareDashed } from 'lucide-react';

export default function MessagesPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">پیام‌ها</h1>
            <Card className="h-[60vh]">
                <CardContent className="h-full flex flex-col items-center justify-center text-center">
                    <MessageSquareDashed className="w-16 h-16 text-muted-foreground mb-4" />
                    <h2 className="text-2xl font-semibold">پیام‌رسان داخلی</h2>
                    <p className="text-muted-foreground mt-2">
                        بخش پیام‌رسان در حال توسعه است.
                        <br />
                        شما می‌توانید از این قسمت با طرفین قرارداد خود در ارتباط باشید.
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
