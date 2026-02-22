# Cat Backend (Express + TypeScript)

Scaffolded backend that proxies TheCatAPI and provides a Mongo-backed users endpoint.

Quick start:

```powershell
cd C:\back
npm install
cp .env.example .env
# set MONGO_URI and CAT_API_KEY in .env
npm run dev
```

Endpoints:
- `GET /breeds` - list breeds
- `GET /breeds/:breed_id` - breed by id
- `GET /breeds/search?q=...` - search breeds
- `GET /images/bybreed?breed_id=...` - images for a breed
- `GET /users/login?email=...&password=...` - login
- `GET /users/register?email=...&password=...&name=...` - register

Notes: Use the provided example API key or set your own in `.env`.
