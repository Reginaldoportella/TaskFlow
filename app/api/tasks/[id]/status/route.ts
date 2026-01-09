import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { authenticate } from '@/lib/middleware';
import { updateTaskStatusSchema } from '@/lib/validations';
import { handleError, successResponse, AppError } from '@/lib/errors';

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const payload = await authenticate(request);
    const { id } = await params;
    const body = await request.json();
    const data = updateTaskStatusSchema.parse(body);

    // Verify task ownership
    const existingTask = await prisma.task.findFirst({
      where: {
        id,
        userId: payload.userId,
      },
    });

    if (!existingTask) {
      throw new AppError('Tarefa não encontrada', 404);
    }

    // Update status
    const task = await prisma.task.update({
      where: { id },
      data: { status: data.status },
      include: {
        tags: {
          include: {
            tag: true,
          },
        },
      },
    });

    return successResponse({
      ...task,
      tags: task.tags.map((t) => t.tag),
    });
  } catch (error) {
    return handleError(error);
  }
}
