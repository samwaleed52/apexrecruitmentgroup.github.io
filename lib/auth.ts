import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';
import { prisma } from './db';
const cookieName = 'apex_admin';
export async function ensureAdminSeed() { if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) return; const exists = await prisma.adminUser.findUnique({ where:{ email: process.env.ADMIN_EMAIL }}); if (!exists) await prisma.adminUser.create({ data:{ email:process.env.ADMIN_EMAIL, passwordHash: await bcrypt.hash(process.env.ADMIN_PASSWORD, 12) }}); }
export async function requireAdmin() { const id = cookies().get(cookieName)?.value; if (!id) return null; return prisma.adminUser.findUnique({ where:{ id }}); }
export async function loginAdmin(email:string,password:string) { await ensureAdminSeed(); const user = await prisma.adminUser.findUnique({ where:{ email }}); if (!user || !(await bcrypt.compare(password,user.passwordHash))) return false; cookies().set(cookieName,user.id,{ httpOnly:true, sameSite:'lax', secure:process.env.NODE_ENV==='production', path:'/' }); return true; }
export function logoutAdmin(){ cookies().delete(cookieName); }
