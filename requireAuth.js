import { cookies } from 'next/headers';
import { verifyToken } from './auth';
import prisma from './prisma';

export async function getAuthedUser() {
  const token = cookies().get('dursti_token')?.value;
  if (!token) return null;
  const data = verifyToken(token);
  if (!data?.uid) return null;
  const user = await prisma.user.findUnique({ where: { id: data.uid } });
  return user;
}
