import axios from 'axios';

export default class CatApiService {
  private apiKey?: string;
  private base: string;

  constructor(apiKey?: string, base?: string) {
    // Prefer explicit constructor values, then env vars, then default
    this.apiKey = apiKey || process.env.CAT_API_KEY;
    this.base = base || process.env.CAT_API_BASE || 'https://api.thecatapi.com/v1';
  }

  private headers() {
    return this.apiKey ? { 'x-api-key': this.apiKey } : undefined;
  }

  async getBreeds() {
    const res = await axios.get(`${this.base}/breeds`, { headers: this.headers() });
    return res.data;
  }

  async searchBreeds(q: string) {
    if (!q) return [];
    const res = await axios.get(`${this.base}/breeds/search`, { params: { q }, headers: this.headers() });
    return res.data;
  }

  async getImagesByBreed(breed_id: string, limit = 10) {
    const res = await axios.get(`${this.base}/images/search`, { params: { breed_id, limit }, headers: this.headers() });
    return res.data;
  }
}
