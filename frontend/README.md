# Frontend (agustinmarquez.dev)

Next.js: portfolio, hub `/clases` y reserva Cal.com.

## Arranque

```bash
npm install
cp .env.example .env.local
npm run dev
```

## `CAL_API_KEY`

Clave en [Cal.com → Settings → Developer → API keys](https://app.cal.com/settings/developer/api-keys). Solo servidor: `frontend/.env.local` en local y **la misma variable en el panel del hosting** (Production; Preview si quieres probar deploys). Nunca en git ni en el cliente.

- Sin clave (local o hosting): el embed de `/clases/reservar` funciona; el aviso de días libres es **genérico**.
- Con clave: `lib/cal/diasLibres.ts` lee overrides largos del horario y huecos del evento `clase` (cache 1 h). Ver `CONTEXT.md` §11.
- Tras añadir o rotar la clave en el hosting: **redeploy**. Sin variable en el entorno de producción el aviso genérico es el comportamiento esperado.
