# Ev2 UT3 — Punteros y memoria dinámica

Del PDF *Intro C++* (después de arrays estáticos). **C++ extra** (no existe en Java/C#).

Se da **después de UT4 u01 arrays** y **antes de UT5 POO** (`VectorOfDoubles` necesita `new[]`).

## Subtema u01punteros

| Pieza | Contenido |
|-------|-----------|
| **U01** | `*`, `&`, `nullptr`, compartir, comparar |
| **U02** | `new` / `delete` (escalar), pila vs heap |
| **U03** | `new[]` / `delete[]`, tamaño en ejecución |
| **U04** | Puntero C (`int*`) vs referencia C++ (`int&`) |
| **U05** | Errores de memoria (fuga, nullptr tras delete, doble delete en texto) |
| **U06** | `struct` + `->` / `(*p).campo` (puente a POO) |
| **E01** | Puntero a variable local (`*p = 10`) |
| **E02** | `new int` / `delete` / `nullptr` |
| **E03** | `new int[5]` / `delete[]` |
| **E04** | Array dinámico rellenado desde `cin` |
| **E05** | Swap vía `int*` |
| **E06** | `struct` en heap con `->` |
| **E07** | Corregir fuga (olvidé `delete`) |
| **E08** | `new` vs `new[]` (elige `delete` / `delete[]`) |

## Cómo ejecutar

```powershell
g++ -std=c++17 .\u01punteros\teoria\introduccion.cpp -o ejemplo
.\ejemplo
```
