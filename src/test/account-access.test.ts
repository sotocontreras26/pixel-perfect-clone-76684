import { beforeEach, describe, expect, it, vi } from 'vitest';
const { getUser } = vi.hoisted(() => ({ getUser: vi.fn() }));
vi.mock('@/integrations/supabase/client', () => ({ supabase: { auth: { getUser } } }));
import { Route } from '@/routes/_authenticated/route';
async function checkGate() {
  const gate = Route.options.beforeLoad;
  if (typeof gate !== 'function') throw new Error('Protected account has no gate');
  return gate({} as never);
}
describe('Personal account access', () => {
  beforeEach(() => getUser.mockReset());
  it('rejects a signed-out visitor before showing the account', async () => {
    getUser.mockResolvedValue({ data: { user: null }, error: null });
    await expect(checkGate()).rejects.toMatchObject({ options: { to: '/auth' } });
  });
  it('allows a verified user to consult the student schedule', async () => {
    getUser.mockResolvedValue({ data: { user: { id: 'verified-student' } }, error: null });
    await expect(checkGate()).resolves.toBeUndefined();
  });
  it('rejects a session that fails verification', async () => {
    getUser.mockResolvedValue({ data: { user: { id: 'invalid-session' } }, error: { message: 'Invalid token' } });
    await expect(checkGate()).rejects.toMatchObject({ options: { to: '/auth' } });
  });
});
