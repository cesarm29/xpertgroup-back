"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const catApiService_1 = __importDefault(require("../src/services/catApiService"));
const axios_1 = __importDefault(require("axios"));
jest.mock('axios');
const mocked = axios_1.default;
describe('CatApiService', () => {
    it('fetches breeds', async () => {
        mocked.get.mockResolvedValueOnce({ data: [{ id: 'abys', name: 'Abyssinian' }] });
        const s = new catApiService_1.default();
        const r = await s.getBreeds();
        expect(r).toHaveLength(1);
        expect(r[0].id).toBe('abys');
    });
});
