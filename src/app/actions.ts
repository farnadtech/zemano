
'use server';

import { suggestMediator, type SuggestMediatorInput, type SuggestMediatorOutput } from '@/ai/flows/suggest-mediator';
import { createProject, submitKyc, createDispute, deposit, requestWithdrawal, createUser, readDb, updateUserKycStatus, loginUser } from '@/lib/db';
import type { z } from 'zod';
import type { newProjectSchema, kycSchema, newUserSchema, loginSchema } from '@/lib/schemas';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function suggestMediatorAction(
  input: SuggestMediatorInput
): Promise<SuggestMediatorOutput> {
  try {
    await createDispute(input);
    revalidatePath('/dashboard/dispute');
    
    const result = await suggestMediator(input);
    return result;
  } catch (error) {
    console.error("Error in suggestMediatorAction:", error);
    throw new Error('Failed to get mediator suggestion.');
  }
}

export async function loginUserAction(data: z.infer<typeof loginSchema>) {
    let user;
    try {
        user = await loginUser(data.email, data.password);
    } catch (error) {
        console.error("Error in loginUserAction:", error);
        // @ts-ignore
        return { success: false, error: error.message || 'خطا در ورود. لطفا دوباره تلاش کنید.' };
    }

    if (!user) {
        return { success: false, error: 'ایمیل یا رمز عبور اشتباه است.' };
    }

    // Redirect based on role - THIS MUST BE OUTSIDE THE TRY/CATCH
    if (user.role === 'ادمین') {
        redirect('/admin/dashboard');
    } else {
        redirect('/dashboard');
    }
}


export async function registerUserAction(data: z.infer<typeof newUserSchema>) {
    try {
        await createUser(data);
    } catch (error) {
        console.error("Error in registerUserAction:", error);
        // @ts-ignore
        return { success: false, error: error.message || 'خطا در ثبت‌نام. لطفا دوباره تلاش کنید.' };
    }
    
    // Redirect to Login page after successful registration
    redirect('/login');
}


export async function createProjectAction(
  data: z.infer<typeof newProjectSchema>
) {
  try {
    const db = await readDb();
    if (db.user.kycStatus !== 'completed') {
        return { success: false, error: 'برای ایجاد پروژه باید احراز هویت شما تکمیل شده باشد.' };
    }

    const amount = data.milestones.reduce((acc, m) => acc + m.amount, 0);
    const projectData = {
      ...data,
      amount,
      deadline: data.deadline.toISOString()
    };
    const newProject = await createProject(projectData);
    revalidatePath('/dashboard/projects');
    return { success: true, project: newProject };
  } catch (error) {
    console.error("Error in createProjectAction:", error);
    return { success: false, error: 'Failed to create project.' };
  }
}

export async function submitKycAction(
  data: z.infer<typeof kycSchema>
) {
    try {
        await submitKyc(data);
        revalidatePath('/dashboard/kyc');
        revalidatePath('/dashboard');
        return { success: true };
    } catch (error) {
        console.error("Error in submitKycAction:", error);
        return { success: false, error: 'Failed to submit KYC information.' };
    }
}

export async function withdrawAction(amount: number) {
    try {
        await requestWithdrawal(amount);
        revalidatePath('/dashboard/wallet');
        return { success: true };
    } catch (error) {
        console.error("Error in withdrawAction:", error);
        // @ts-ignore
        return { success: false, error: error.message || 'خطا در ثبت درخواست برداشت.' };
    }
}

export async function depositAction(amount: number) {
    try {
        await deposit(amount);
        revalidatePath('/dashboard/wallet');
        return { success: true };
    } catch (error) {
        console.error("Error in depositAction:", error);
        return { success: false, error: 'خطا در افزایش موجودی.' };
    }
}


export async function manageKycAction(userId: string, status: 'completed' | 'rejected') {
    try {
        // In a real app, you'd check if the current user is an admin
        await updateUserKycStatus(userId, status);
        revalidatePath('/admin/kyc');
        revalidatePath(`/admin/kyc/${userId}`);
        return { success: true };
    } catch (error) {
        console.error("Error in manageKycAction:", error);
        return { success: false, error: 'Failed to update KYC status.' };
    }
}
