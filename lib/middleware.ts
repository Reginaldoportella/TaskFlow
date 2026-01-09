import { NextRequest } from 'next/server';
import { verifyToken, JWTPayload } from './auth';
import { AppError } from './errors';

export async function authenticate(request: NextRequest): Promise<JWTPayload> {
  const authHeader = request.headers.get('authorization');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError('Token não fornecido', 401);
  }

  const token = authHeader.substring(7);
  const payload = verifyToken(token);

  if (!payload) {
    throw new AppError('Token inválido ou expirado', 401);
  }

  return payload;
}
