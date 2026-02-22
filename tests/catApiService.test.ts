import CatApiService from '../src/services/catApiService';
import axios from 'axios';

jest.mock('axios');
const mocked = axios as jest.Mocked<typeof axios>;

describe('CatApiService', () => {
  it('fetches breeds', async () => {
    mocked.get.mockResolvedValueOnce({ data: [{ id: 'abys', name: 'Abyssinian' }] });
    const s = new CatApiService();
    const r = await s.getBreeds();
    expect(r).toHaveLength(1);
    expect(r[0].id).toBe('abys');
  });
});
