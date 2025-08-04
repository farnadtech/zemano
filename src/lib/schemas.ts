import { z } from 'zod';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

export const kycSchema = z.object({
  fullName: z.string().min(3, "نام کامل الزامی است"),
  nationalId: z.string().length(10, "کد ملی باید ۱۰ رقم باشد"),
  mobile: z.string().regex(/^09\d{9}$/, "شماره موبایل معتبر نیست"),
  birthDate: z.string().min(1, "تاریخ تولد الزامی است"),
  province: z.string().min(1, "استان الزامی است"),
  city: z.string().min(1, "شهر الزامی است"),
  idCardImage: z.string().min(1, "ارسال تصویر کارت ملی الزامی است."),
  selfieImage: z.string().min(1, "ارسال تصویر سلفی الزامی است."),
});

export const milestoneSchema = z.object({
  description: z.string().min(5, "توضیحات مرحله باید حداقل ۵ کاراکتر باشد"),
  amount: z.coerce.number().positive("مبلغ باید یک عدد مثبت باشد"),
});

export const newProjectSchema = z.object({
  title: z.string().min(5, "عنوان پروژه باید حداقل ۵ کاراکتر باشد"),
  description: z.string().min(20, "توضیحات پروژه باید حداقل ۲۰ کاراکتر باشد"),
  deadline: z.date({
    required_error: "ددلاین پروژه الزامی است.",
  }),
  freelancerIdentity: z.string().min(5, "ایمیل یا شماره موبایل مجری الزامی است"),
  milestones: z.array(milestoneSchema).min(1, "حداقل یک مرحله پرداخت باید تعریف شود"),
});

export const disputeSchema = z.object({
  disputeDetails: z.string().min(50, "جزئیات اختلاف باید حداقل ۵۰ کاراکتر باشد."),
  clientPreferences: z.string().optional(),
  freelancerPreferences: z.string().optional(),
});

export const newUserSchema = z.object({
    firstName: z.string().min(2, "نام باید حداقل ۲ کاراکتر باشد"),
    lastName: z.string().min(2, "نام خانوادگی باید حداقل ۲ کاراکتر باشد"),
    email: z.string().email("ایمیل معتبر نیست"),
    password: z.string().min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد"),
    role: z.enum(['کارفرما', 'مجری', 'ادمین'], {
        required_error: "انتخاب نقش الزامی است.",
    }),
});

export const loginSchema = z.object({
    email: z.string().email("ایمیل معتبر نیست"),
    password: z.string().min(1, "رمز عبور الزامی است"),
});
