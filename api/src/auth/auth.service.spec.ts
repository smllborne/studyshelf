import { describe, expect, it, vi } from 'vitest';
import { AuthService } from './auth.service.js';

describe('AuthService', () => {
  it('rejects login for an unknown email', async () => {
    const prisma = { user: { findUnique: vi.fn().mockResolvedValue(null) } };
    const service = new AuthService(prisma as any, {} as any);

    await expect(
      service.login({ email: 'no@example.com', password: 'password123' }),
    ).rejects.toThrow('Invalid credentials');
  });
});