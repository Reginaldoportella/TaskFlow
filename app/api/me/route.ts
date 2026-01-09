import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { authenticate } from '@/lib/middleware';
import { handleError, successResponse } from '@/lib/errors';

export async function GET(request: NextRequest) {
  try {
    const payload = await authenticate(request);

    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    });

    if (!user) {
      throw new Error('Usuário não encontrado');
    }

    return successResponse({ user });
  } catch (error) {
    return handleError(error);
  }
}
