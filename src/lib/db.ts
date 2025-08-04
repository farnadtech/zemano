
import fs from 'fs/promises';
import path from 'path';
import { z } from 'zod';
import { kycSchema, newProjectSchema, disputeSchema, newUserSchema, loginSchema } from './schemas';

// --- Session Management ---
const sessionPath = path.join(process.cwd(), 'src', 'lib', 'session.json');

async function getCurrentUserId(): Promise<string | null> {
    try {
        const data = await fs.readFile(sessionPath, 'utf-8');
        const session = JSON.parse(data);
        return session.currentUserId || 'static-user-id'; // Fallback for safety
    } catch (error) {
        // If file doesn't exist, default to the static user
        return 'static-user-id';
    }
}

export async function setCurrentUser(userId: string | null) {
    const session = { currentUserId: userId };
    await fs.writeFile(sessionPath, JSON.stringify(session, null, 2), 'utf-8');
}
// --- End Session Management ---


const dbPath = path.join(process.cwd(), 'src', 'lib', 'db.json');

async function readDbFile() {
    try {
        const data = await fs.readFile(dbPath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        // If the file doesn't exist, return a default structure
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
            return {
                users: {
                    'static-user-id': {
                        id: 'static-user-id',
                        balance: 500000,
                        kycStatus: 'none', // none, pending, completed, rejected
                        role: 'کارفرما',
                        email: 'user@test.com',
                        password: 'password123',
                        createdAt: new Date().toISOString()
                    },
                    'admin-user-id': {
                        id: 'admin-user-id',
                        balance: 0,
                        kycStatus: 'completed',
                        role: 'ادمین',
                        email: 'admin@zemano.com',
                        firstName: 'ادمین',
                        lastName: 'سیستم',
                        password: "adminpassword",
                        createdAt: new Date().toISOString()
                    }
                },
                projects: [],
                transactions: [],
                disputes: [],
            };
        }
        throw error;
    }
}

async function writeDbFile(data: any) {
    await fs.writeFile(dbPath, JSON.stringify(data, null, 2), 'utf-8');
}


export async function readDb() {
    const db = await readDbFile();
    const userId = await getCurrentUserId();
    
    if (!userId || !db.users[userId]) {
         // Fallback to a default user if something goes wrong or no one is "logged in"
         const defaultUser = db.users['static-user-id'];
         await setCurrentUser(defaultUser.id);
         return {
            user: defaultUser,
            projects: db.projects.filter((p: any) => p.userId === defaultUser.id),
            transactions: db.transactions.filter((t: any) => t.userId === defaultUser.id),
            disputes: db.disputes.filter((d: any) => d.userId === defaultUser.id),
            allUsersForAdmin: Object.values(db.users)
         }
    }

    const currentUser = db.users[userId];
    
    let projects, transactions, disputes;

    if (currentUser.role === 'ادمین') {
        projects = db.projects;
        transactions = db.transactions;
        disputes = db.disputes;
    } else if (currentUser.role === 'کارفرما') {
        projects = db.projects.filter((p: any) => p.userId === userId);
        transactions = db.transactions.filter((t: any) => t.userId === userId);
        disputes = db.disputes.filter((d: any) => d.userId === userId);
    } else { // مجری
         projects = db.projects.filter((p: any) => p.freelancerIdentity === currentUser.email);
         transactions = db.transactions.filter((t: any) => t.userId === userId);
         disputes = db.disputes.filter((d: any) => d.userId === userId);
    }


    return {
        user: currentUser,
        projects,
        transactions,
        disputes,
        allUsersForAdmin: Object.values(db.users)
    };
}


export async function getUserByIdForAdmin(userId: string) {
    const db = await readDbFile();
    // A real app should have an authorization check here.
    const user = db.users[userId];
    if (!user) {
        return null;
    }
    return user;
}


export async function createUser(userData: z.infer<typeof newUserSchema>) {
    const db = await readDbFile();
    
    const existingUser = Object.values(db.users).find((user: any) => user.email === userData.email);
    if(existingUser) {
        throw new Error('کاربری با این ایمیل قبلا ثبت‌نام کرده است.');
    }

    const userId = `user_${Date.now()}`;
    
    const newUser = {
        id: userId,
        ...userData,
        balance: 0,
        kycStatus: 'none',
        createdAt: new Date().toISOString()
    };
    
    db.users[userId] = newUser;
    await writeDbFile(db);
    return newUser;
}

export async function loginUser(email: string, password: string): Promise<any | null> {
    const db = await readDbFile();
    const user = Object.values(db.users).find((u: any) => u.email === email) as any;

    if (user && user.password === password) {
        await setCurrentUser(user.id); // Set the current user on successful login
        return user;
    }
    
    await setCurrentUser(null); // Clear user on failed login
    return null;
}


export async function createProject(projectData: z.infer<typeof newProjectSchema>) {
    const db = await readDbFile();
    const userId = await getCurrentUserId();
    if (!userId) throw new Error("User not logged in");
    
    const newProject = { 
        id: `proj_${Date.now()}`,
        ...projectData, 
        userId,
        status: 'pending', // 'pending', 'active', 'completed', 'dispute'
        role: 'کارفرما', // 'کارفرما' or 'مجری'
        createdAt: new Date().toISOString()
    };
    
    db.projects.push(newProject);
    await writeDbFile(db);
    return newProject;
}

export async function submitKyc(kycData: z.infer<typeof kycSchema>) {
    const db = await readDbFile();
    const userId = await getCurrentUserId();
    if (!userId) throw new Error("User not logged in");
    
    if (!db.users[userId]) {
        throw new Error("User not found");
    }
    
    db.users[userId].kycData = kycData;
    db.users[userId].kycStatus = 'pending';
    
    await writeDbFile(db);
}

export async function updateUserKycStatus(userId: string, status: 'completed' | 'rejected') {
    const db = await readDbFile();
    if (!db.users[userId]) {
        throw new Error("User not found.");
    }
    db.users[userId].kycStatus = status;
    await writeDbFile(db);
}


export async function createDispute(disputeData: z.infer<typeof disputeSchema>) {
    const db = await readDbFile();
    const userId = await getCurrentUserId();
    if (!userId) throw new Error("User not logged in");
    
    const newDispute = { 
        id: `disp_${Date.now()}`,
        ...disputeData, 
        userId, 
        status: 'pending', // 'pending', 'resolved'
        createdAt: new Date().toISOString()
    };
    
    db.disputes.push(newDispute);
    await writeDbFile(db);
    return newDispute;
}


export async function deposit(amount: number) {
    const db = await readDbFile();
    const userId = await getCurrentUserId();
    if (!userId) throw new Error("User not logged in");
    
    const user = db.users[userId];
    if (!user) throw new Error("User not found.");

    user.balance = (user.balance || 0) + amount;

    const newTransaction = {
        id: `txn_${Date.now()}`,
        userId,
        type: 'deposit',
        description: 'افزایش موجودی از درگاه',
        amount,
        date: new Date().toLocaleDateString('fa-IR'),
        status: 'completed',
        createdAt: new Date().toISOString()
    };

    db.transactions.push(newTransaction);
    await writeDbFile(db);
}

export async function requestWithdrawal(amount: number) {
    const db = await readDbFile();
    const userId = await getCurrentUserId();
     if (!userId) throw new Error("User not logged in");
    
    const user = db.users[userId];
    if (!user) throw new Error("User not found.");

    if (user.balance < amount) {
        throw new Error('موجودی کافی نیست.');
    }
    
    const newTransaction = {
        id: `txn_${Date.now()}`,
        userId,
        type: 'withdraw',
        description: 'درخواست برداشت وجه',
        amount: -amount,
        date: new Date().toLocaleDateString('fa-IR'),
        status: 'pending',
        createdAt: new Date().toISOString()
    };

    db.transactions.push(newTransaction);
    await writeDbFile(db);
}

    