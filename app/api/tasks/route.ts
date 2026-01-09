import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { authenticate } from '@/lib/middleware';
import { createTaskSchema, taskQuerySchema } from '@/lib/validations';
import { handleError, successResponse } from '@/lib/errors';
import { Prisma } from '@prisma/client';

export async function GET(request: NextRequest) {
  try {
    const payload = await authenticate(request);
    const { searchParams } = new URL(request.url);

    const emptyToUndefined = (value: string | null) =>
      value === null || value === '' ? undefined : value;

    const query = taskQuerySchema.parse({
      status: emptyToUndefined(searchParams.get('status')),
      priority: emptyToUndefined(searchParams.get('priority')),
      search: emptyToUndefined(searchParams.get('search')),
      page: emptyToUndefined(searchParams.get('page')),
      limit: emptyToUndefined(searchParams.get('limit')),
    });

    const where: Prisma.TaskWhereInput = {
      userId: payload.userId,
      ...(query.status && { status: query.status }),
      ...(query.priority && { priority: query.priority }),
      ...(query.search && {
        OR: [
          { title: { contains: query.search, mode: 'insensitive' } },
          { description: { contains: query.search, mode: 'insensitive' } },
        ],
      }),
    };

    const [tasks, total] = await Promise.all([
      prisma.task.findMany({
        where,
        include: {
          tags: {
            include: {
              tag: true,
            },
          },
        },
        orderBy: [
          { status: 'asc' },
          { priority: 'desc' },
          { createdAt: 'desc' },
        ],
        skip: (query.page - 1) * query.limit,
        take: query.limit,
      }),
      prisma.task.count({ where }),
    ]);

    return successResponse({
      tasks: tasks.map((task) => ({
        ...task,
        tags: task.tags.map((t) => t.tag),
      })),
      pagination: {
        page: query.page,
        limit: query.limit,
        total,
        totalPages: Math.ceil(total / query.limit),
      },
    });
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const payload = await authenticate(request);
    const body = await request.json();
    const data = createTaskSchema.parse(body);

    const task = await prisma.task.create({
      data: {
        userId: payload.userId,
        title: data.title,
        description: data.description,
        status: data.status,
        priority: data.priority,
        dueDate: data.dueDate ? new Date(data.dueDate) : null,
        tags: data.tags
          ? {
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
            }
          : undefined,
      },
      include: {
        tags: {
          include: {
            tag: true,
          },
        },
      },
    });

    return successResponse(
      {
        ...task,
        tags: task.tags.map((t) => t.tag),
      },
      201
    );
  } catch (error) {
    return handleError(error);
  }
}
