'use server';

import { prisma } from '@/lib/prisma';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import bcrypt from 'bcryptjs';

async function requireUser() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    redirect('/login');
  }
  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });
  if (!user) {
    redirect('/login');
  }
  return user;
}

export async function updateProfile(formData: FormData) {
  const user = await requireUser();

  const name = (formData.get('name') as string | null)?.trim();
  if (!name) {
    redirect('/account?error=name');
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { name },
  });

  revalidatePath('/account');
  redirect('/account?notice=profile');
}

export async function changePassword(formData: FormData) {
  const user = await requireUser();

  // Accounts created through Google sign-in have no password to change.
  if (!user.password) {
    redirect('/account?error=nopassword');
  }

  const currentPassword = formData.get('current_password') as string | null;
  const newPassword = formData.get('new_password') as string | null;

  if (!currentPassword || !newPassword || newPassword.length < 8) {
    redirect('/account?error=password');
  }

  const matches = await bcrypt.compare(currentPassword, user.password);
  if (!matches) {
    redirect('/account?error=current');
  }

  const hashedPassword = await bcrypt.hash(newPassword, 12);
  await prisma.user.update({
    where: { id: user.id },
    data: { password: hashedPassword },
  });

  revalidatePath('/account');
  redirect('/account?notice=password');
}
