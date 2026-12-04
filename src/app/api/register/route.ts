import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { sendWelcomeEmail, sendAdminNotification } from '@/lib/email';
import { isAdminEmail } from '@/lib/auth-helpers';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password, courseId } = body;

    if (!name || !email || !password) {
      return new NextResponse('Missing info', { status: 400 });
    }

    const trimmedEmail = email.trim().toLowerCase();

    const userExists = await prisma.user.findUnique({
      where: {
        email: trimmedEmail
      }
    });

    if (userExists) {
      return new NextResponse('User already exists', { status: 409 });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const isSuperAdmin = isAdminEmail(trimmedEmail);

    const user = await prisma.user.create({
      data: {
        name,
        email: trimmedEmail,
        password: hashedPassword,
        role: isSuperAdmin ? 'ADMIN' : 'STUDENT'
      }
    });

    // Create an enrollment record for the user if they are a student
    if (!isSuperAdmin) {
      const selectedCourseId = (!courseId || courseId === 'certificate-in-biblical-studies')
        ? 'cert-biblical-studies'
        : courseId;

      await prisma.enrollment.create({
        data: {
          userId: user.id,
          courseId: selectedCourseId,
          status: 'ACTIVE'
        }
      });

      // Send transactional emails
      sendWelcomeEmail(trimmedEmail, name).catch(console.error);
      sendAdminNotification(name, trimmedEmail, selectedCourseId).catch(console.error);
    }

    return NextResponse.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (error: any) {
    console.log('REGISTRATION_ERROR', error);
    return new NextResponse(error instanceof Error ? error.message : String(error), { status: 500 });
  }
}
