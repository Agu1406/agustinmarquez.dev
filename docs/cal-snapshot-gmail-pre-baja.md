# Snapshot Cal cuenta Gmail (pre-baja)

Backup antes de cancelar duplicados en la cuenta antigua. No publicar en `public/`.

- **Fecha snapshot:** 2026-12-16 (Europe/Madrid)
- **Cuenta Gmail (origen):** `aguanto1406@gmail.com` · username `agustin-antonio-marquez-pina-pgqu0f` · user id `3523143`
- **Cuenta nueva (destino):** `agu1406` · `agustin6041@outlook.es` · event type `8317198`
- **Event type Gmail:** `8085857` (`clase`)

Horarios en **Europe/Madrid**. Meet de Gmail ≠ Meet de agu1406 (traspaso recreó citas).

---

## Upcoming a cancelar (Gmail)

| Alumno | Email | Inicio | Fin | UID Gmail | Meet Gmail | ¿En agu1406? | UID agu1406 | Meet agu1406 |
|--------|-------|--------|-----|-----------|------------|--------------|-------------|--------------|
| Adam Piechocinski | apc97475@gmail.com | mié 17 dic 2026 16:00 | 17:00 | `7VvhPqSxZ4NsY9R8ptmqiJ` | https://meet.google.com/jcq-qzqn-vny | Sí | `pLH5xMbw7m3n8ukhvh1DRV` | https://meet.google.com/jfb-qsmo-wpc |
| Sandra | sandra.merlo@hotmail.es | vie 18 dic 2026 11:00 | 12:00 | `pJjS8azY3QQ1RmhXMCgLe7` | https://meet.google.com/ijy-jgvs-zpq | Sí | `xe9ZN38vY41gLVGpMa63A9` | https://meet.google.com/igv-tjbu-vbz |
| Rafael Morones Burgos | meteosat@hotmail.com | sáb 19 dic 2026 11:00 | 12:00 | `bGUe4z1PkV6SmoT2jMDuhy` | https://meet.google.com/vse-kbyx-wzf | Sí | `by7VDovuAmhdEdRrpbJ9eu` | https://meet.google.com/oth-ikpf-qhk |
| Rafael Morones Burgos | meteosat@hotmail.com | sáb 19 dic 2026 12:00 | 13:00 | `jmMFALwHfCW1HtpeHxxfvr` | https://meet.google.com/meu-uywi-rnx | Sí | `jeK9oza6oEATcSU87hq3wR` | https://meet.google.com/jmn-vdpp-ihc |
| Pau | elomcraf387@gmail.com | mar 23 dic 2026 17:00 | 18:00 | `wMMitoBQhVj5K7oCgZ38ga` | https://meet.google.com/rrw-hbeh-zsh | Sí | `mCnMDEooBksLQxHSYV9h2P` | https://meet.google.com/vxh-skvx-wvx |

Campos booking (Gmail): asignatura + privacidad ya rellenados en estas cinco.

### Detalle crudo (por si hay que recrear)

```
id=30522621 uid=7VvhPqSxZ4NsY9R8ptmqiJ Adam Piechocinski apc97475@gmail.com
  start=2026-12-17T15:00:00.000Z end=2026-12-17T16:00:00.000Z asignatura=Java
  meet=https://meet.google.com/jcq-qzqn-vny

id=30562712 uid=pJjS8azY3QQ1RmhXMCgLe7 Sandra sandra.merlo@hotmail.es
  start=2026-12-18T10:00:00.000Z end=2026-12-18T11:00:00.000Z asignatura=Java
  meet=https://meet.google.com/ijy-jgvs-zpq

id=30626236 uid=bGUe4z1PkV6SmoT2jMDuhy Rafael Morones Burgos meteosat@hotmail.com
  start=2026-12-19T10:00:00.000Z end=2026-12-19T11:00:00.000Z asignatura=TFG
  meet=https://meet.google.com/vse-kbyx-wzf

id=30626270 uid=jmMFALwHfCW1HtpeHxxfvr Rafael Morones Burgos meteosat@hotmail.com
  start=2026-12-19T11:00:00.000Z end=2026-12-19T12:00:00.000Z asignatura=TFG
  meet=https://meet.google.com/meu-uywi-rnx

id=30568801 uid=wMMitoBQhVj5K7oCgZ38ga Pau elomcraf387@gmail.com
  start=2026-12-23T16:00:00.000Z end=2026-12-23T17:00:00.000Z asignatura=Java
  meet=https://meet.google.com/rrw-hbeh-zsh
```

---

## Past reciente (no cancelar; solo backup)

Incluye el traspaso ya pasado (p. ej. David 16 dic). Total past en cuenta al snapshot: **38**.

| Alumno | Email | Inicio (UTC) | UID Gmail | Meet |
|--------|-------|--------------|-----------|------|
| Adam Piechocinski | apc97475@gmail.com | 2026-12-16T15:00:00.000Z | `nKjm7jmqXMziRJ6smWybba` | https://meet.google.com/bmf-vegy-ums |
| David Hernández | davitin1.80@gmail.com | 2026-12-16T12:00:00.000Z | `emhZ3EDoz1bp8hR6jxZXxt` | https://meet.google.com/xri-pnnu-kne |
| David Hernández | davitin1.80@gmail.com | 2026-12-16T11:00:00.000Z | `uCEp22AayejrDxYb44sdNv` | https://meet.google.com/kja-rhiv-omp |
| Sandra | sandra.merlo@hotmail.es | 2026-12-16T10:00:00.000Z | `wzcUPofrfkQGvKvzjNhTFT` | https://meet.google.com/rzj-mfkm-qvd |

(David 16 dic: ya pasado; no recreado en agu1406. El resto past no entra en la baja.)

---

## Cancelaciones realizadas

- **Fecha/hora:** 2026-12-16 ~20:21 Europe/Madrid (`updatedAt` API ~19:21 UTC)
- **Motivo:** Migración a nueva cuenta Cal; la cita sigue activa en el enlace nuevo.
- **Upcoming Gmail tras baja:** 0 (verificado con `get_bookings` status=upcoming)

| UID Gmail | Alumno | Cancelado | Notas |
|-----------|--------|-----------|-------|
| `7VvhPqSxZ4NsY9R8ptmqiJ` | Adam | Sí (`cancelled`) | Email cancelación Cal |
| `pJjS8azY3QQ1RmhXMCgLe7` | Sandra | Sí (`cancelled`) | Email cancelación Cal |
| `bGUe4z1PkV6SmoT2jMDuhy` | Rafael 11:00 | Sí (`cancelled`) | Email cancelación Cal |
| `jmMFALwHfCW1HtpeHxxfvr` | Rafael 12:00 | Sí (`cancelled`) | Email cancelación Cal |
| `wMMitoBQhVj5K7oCgZ38ga` | Pau | Sí (`cancelled`) | Email cancelación Cal |

La cita válida es la de **agu1406** (Meet de la columna derecha en la tabla upcoming). No borrar este MD: backup por si hay que recrear.
