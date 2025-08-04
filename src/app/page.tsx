import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck, Landmark, Users, MessageSquareHeart } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2">
          <ShieldCheck className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold">ضمانو</span>
        </Link>
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">ورود</Link>
          </Button>
          <Button asChild>
            <Link href="/register">شروع کنید</Link>
          </Button>
        </div>
      </header>

      <main className="flex-grow">
        <section className="text-center py-20 lg:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl lg:text-6xl font-extrabold text-gray-900 dark:text-white leading-tight">
              پلتفرم پرداخت امن پروژه‌ها
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg lg:text-xl text-gray-600 dark:text-gray-300">
              «ضمانو» با ایجاد یک فضای امن و شفاف، پرداخت‌های شما را تا رضایت کامل نزد خود نگه می‌دارد. با خیال راحت پروژه خود را پیش ببرید.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/dashboard/projects/new">ایجاد پروژه جدید</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#features">بیشتر بدانید</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="features" className="py-20 bg-white dark:bg-gray-900">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold">چرا ضمانو؟</h2>
              <p className="mt-2 text-gray-600 dark:text-gray-400">امنیت، شفافیت و اعتماد در تمام مراحل پروژه</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                    <Landmark className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="mt-4">پرداخت امانی (Escrow)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300">
                    مبلغ پروژه تا زمان تأیید نهایی توسط شما، نزد ما امانت می‌ماند.
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="mt-4">احراز هویت کامل (KYC)</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300">
                    تمام کاربران برای امنیت بیشتر، به صورت کامل احراز هویت می‌شوند.
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                    <ShieldCheck className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="mt-4">سیستم داوری تخصصی</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300">
                    در صورت بروز اختلاف، داوران متخصص و بی‌طرف ما مشکل را حل خواهند کرد.
                  </p>
                </CardContent>
              </Card>
               <Card className="text-center">
                <CardHeader>
                  <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                    <MessageSquareHeart className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="mt-4">قرارداد و ارتباط شفاف</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300">
                    قرارداد دیجیتال و پیام‌رسان داخلی برای شفافیت کامل در ارتباطات.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-100 dark:bg-gray-900 border-t">
        <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-gray-600 dark:text-gray-400">
          <p>&copy; {new Date().getFullYear()} ضمانو. تمام حقوق محفوظ است.</p>
        </div>
      </footer>
    </div>
  );
}
