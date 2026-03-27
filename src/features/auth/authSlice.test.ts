import { configureStore } from '@reduxjs/toolkit';
import authReducer, { loginAsync, logout } from './authSlice';

jest.mock('../../services/userService', () => ({
  getUsers: jest.fn(),
}));

import { getUsers } from '../../services/userService';
const mockGetUsers = getUsers as jest.MockedFunction<typeof getUsers>;

const fakeUser = {
  id: 1, name: 'Alice', username: 'alice', email: 'alice@test.com',
  phone: '123', website: 'a.com',
  address: { street: 's', suite: 'u', city: 'c', zipcode: 'z', geo: { lat: '0', lng: '0' } },
  company: { name: 'Acme', catchPhrase: 'cp', bs: 'bs' },
};

function makeStore() {
  return configureStore({ reducer: { auth: authReducer } });
}

describe('authSlice', () => {
  beforeEach(() => jest.clearAllMocks());

  it('login success sets user and status', async () => {
    mockGetUsers.mockResolvedValue([fakeUser]);
    const store = makeStore();
    await store.dispatch(loginAsync({ email: 'alice@test.com', password: 'any' }));
    const state = store.getState().auth;
    expect(state.status).toBe('succeeded');
    expect(state.user?.email).toBe('alice@test.com');
  });

  it('login pending sets loading state', () => {
    const store = makeStore();
    store.dispatch(loginAsync.pending('', { email: '', password: '' }));
    expect(store.getState().auth.status).toBe('loading');
  });

  it('login failure sets error', async () => {
    mockGetUsers.mockResolvedValue([fakeUser]);
    const store = makeStore();
    await store.dispatch(loginAsync({ email: 'nobody@test.com', password: 'x' }));
    const state = store.getState().auth;
    expect(state.status).toBe('failed');
    expect(state.error).toBeTruthy();
  });

  it('logout clears user', async () => {
    mockGetUsers.mockResolvedValue([fakeUser]);
    const store = makeStore();
    await store.dispatch(loginAsync({ email: 'alice@test.com', password: 'any' }));
    store.dispatch(logout());
    const state = store.getState().auth;
    expect(state.user).toBeNull();
    expect(state.status).toBe('idle');
  });
});
