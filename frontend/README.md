# Frontend (agustinmarquez.dev)

Next.js: portfolio, hub `/clases` y reserva Cal.com.

## Arranque

```bash
npm install
cp .env.example .env.local
npm run dev
```

## `CAL_API_KEY`

Clave en [Cal.com → Settings → Developer → API keys](https://app.cal.com/settings/developer/api-keys). Solo servidor. Nunca en git ni en el cliente (`NEXT_PUBLIC_…` no).

| Entorno | Dónde va |
|---------|----------|
| Local (`npm run dev` / `next start`) | `frontend/.env.local` (copiar desde `.env.example`). Vercel **no** sube este fichero. |
| Producción / Preview | [Vercel](https://vercel.com) → proyecto del frontend (Root Directory `frontend`) → **Settings → Environment Variables** → Name `CAL_API_KEY` → Environments **Production** (y **Preview** si quieres el aviso también en PR) → guardar → **Redeploy** el deployment de Production. |

- Sin clave (local o hosting): el embed de `/clases/reservar` funciona; el aviso de días libres es **genérico**.
- Con clave: `lib/cal/diasLibres.ts` lee overrides largos del horario y huecos del evento `clase` (cache 1 h). Ver `CONTEXT.md` §11.
- Tras añadir o rotar la clave en Vercel: **redeploy**. Sin variable en Production el aviso genérico es el comportamiento esperado.
