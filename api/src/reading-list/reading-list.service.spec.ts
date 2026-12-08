import { describe, expect, it, vi } from 'vitest';
import { ReadingListService } from './reading-list.service.js';

describe('ReadingListService', () => {
  it('rejects saving a resource that does not exist', async () => {
    const prisma = {
      resource: { findUnique: vi.fn().mockResolvedValue(null) },
    };
    const service = new ReadingListService(prisma as any);
    await expect(service.save(1, 99)).rejects.toThrow('Resource not found');
  });

  it('only updates the logged-in user’s item', async () => {
    const updateMany = vi.fn().mockResolvedValue({ count: 0 });
    const service = new ReadingListService({
      savedResource: { updateMany },
    } as any);

    await expect(service.setRead(2, 1, true)).rejects.toThrow('Not in your');
    expect(updateMany).toHaveBeenCalledWith({
      where: { userId: 2, resourceId: 1 },
      data: { isRead: true },
    });
  });
});