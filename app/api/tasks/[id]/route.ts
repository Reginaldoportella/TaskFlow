import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { authenticate } from '@/lib/middleware';
import { updateTaskSchema } from '@/lib/validations';
import { handleError, successResponse, AppError } from '@/lib/errors';

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const payload = await authenticate(request);
    const { id } = await params;

    const task = await prisma.task.findFirst({
      where: {
        id,
        userId: payload.userId,
      },
      include: {
        tags: {
          include: {
            tag: true,
          },
        },
      },
    });

    if (!task) {
      throw new AppError('Tarefa não encontrada', 404);
    }

    return successResponse({
      ...task,
      tags: task.tags.map((t) => t.tag),
    });
  } catch (error) {
    return handleError(error);
  }
}

export async function PATCH(request: NextRequest, { params }: RouteParams) {
  try {
    const payload = await authenticate(request);
    const { id } = await params;
    const body = await request.json();
    const data = updateTaskSchema.parse(body);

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

    // Update task
    const task = await prisma.task.update({
      where: { id },
      data: {
        ...(data.title !== undefined && { title: data.title }),
        ...(data.description !== undefined && { description: data.description }),
        ...(data.status !== undefined && { status: data.status }),
        ...(data.priority !== undefined && { priority: data.priority }),
        ...(data.dueDate !== undefined && {
          dueDate: data.dueDate ? new Date(data.dueDate) : null,
        }),
        ...(data.tags !== undefined && {
          tags: {
            deleteMany: {},
            create: data.tags.map((tagName) => ({
              tag: {
                connectOrCreate: {
                  where: {
                    name_userId: {
                      name: tagName,
                      userId: payload.userId,
                    },
                  },
                  create: {
                    name: tagName,
                    userId: payload.userId,
                  },
                },
              },
            })),
          },
        }),
      },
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

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const payload = await authenticate(request);
    const { id } = await params;

    // Verify task ownership
    const task = await prisma.task.findFirst({
      where: {
        id,
        userId: payload.userId,
      },
    });

    if (!task) {
      throw new AppError('Tarefa não encontrada', 404);
    }

    await prisma.task.delete({
      where: { id },
    });

    return successResponse({ message: 'Tarefa deletada com sucesso' });
  } catch (error) {
    return handleError(error);
  }
}
