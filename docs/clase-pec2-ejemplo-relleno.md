# PEC-2 — Ejemplo de clase (relleno)

> **EJEMPLO DIDÁCTICO — NO ENTREGAR A LA UNED**  
> **Proyector:** [/clase-pec2](https://agustinmarquez.dev/clase-pec2) (temporal, noindex).  
> Modelo para que el titular explique el método en clase (15 dic, 11:00).  
> **David** debe reescribir con sus palabras, su DNI (ya aplicado) y sus números.  
> La PEC prohíbe usar IA para elaborar la práctica del alumno.

**Asignatura:** Calidad del Software (UNED) — PEC-2, curso 2026-2027  
**Normas:** ISO/IEC 25010 (producto) + ISO/IEC 25040 (evaluación, Act. 1 y 2)

---

## Portada (simulada)

| Campo | Valor |
|-------|--------|
| Título | PEC-2 — Evaluación de calidad de producto |
| Alumno (clase) | David (ejemplo didáctico) |
| Documento | *Cálculos DNI ya hechos por el alumno; no se reproducen aquí* |
| Curso | 2026-2027 |
| Fichero real de entrega | `PEC2_APELLIDOS_NOMBRE.pdf` (el suyo) |

---

## Índice

1. Subcaracterísticas seleccionadas  
2. Planteamiento del problema (empresa y herramienta)  
3. Por qué cada subcaracterística es esencial y crítica  
4. ISO/IEC 25040 — Actividad 1: Definir la evaluación  
5. ISO/IEC 25040 — Actividad 2: Diseñar la evaluación  
6. Ejemplo práctico (una métrica)  
7. Qué debe personalizar David  

---

## 1. Subcaracterísticas seleccionadas

Las tres que David debe usar (método DNI del enunciado; ya calculadas por él):

| # | Característica | Subcaracterística |
|---|----------------|-------------------|
| 1 | Capacidad de interacción | **Reconocibilidad de la adecuación** |
| 2 | Mantenibilidad | **Reusabilidad** |
| 3 | Flexibilidad | **Reemplazabilidad** |

En la memoria real: pegar el DNI (sin letras → seis últimas cifras → tres grupos) y la tabla del PDF. Aquí partimos de estas tres.

---

## 2. Planteamiento del problema

### 2.1 Empresa imaginaria

**ClinicForm Kits S.L.** diseña y vende **kits de formularios clínicos y consentimientos digitales** a hospitales y grupos sanitarios. Opera en varios centros con distinta HCE (historia clínica electrónica) y con cambios frecuentes de proveedor de firma electrónica o de almacenamiento. El negocio vive de desplegar kits correctos, rápidos y auditables; un formulario equivocado o un bloqueo de proveedor tiene coste legal y clínico.

### 2.2 Herramienta software: FormFit Hub

**Finalidad:** permitir que personal clínico y de calidad elijan, previsualicen y desplieguen el formulario adecuado a cada acto (alta, consentimiento, checklist quirófano, etc.), reutilizando bloques validados y pudiendo sustituir módulos (firma, almacenamiento) sin rehacer toda la integración.

**Funciones relevantes (donde las tres subcaracterísticas son críticas):**

- Catálogo con título, etiqueta de acto clínico y **vista previa del propósito** (qué problema resuelve el formulario) antes de abrirlo.  
- Búsqueda y filtros por especialidad / tipo de acto.  
- Biblioteca de **bloques reutilizables** (datos del paciente, firmas, cláusulas legales) versionados.  
- API / conectores para **motor de firma** y **almacén documental**, intercambiables.  
- Registro de auditoría de qué plantilla se usó y con qué versión de bloques.

**Arquitectura (resumen):**

- Cliente web (panel clínico / calidad).  
- Backend de catálogo y versiones.  
- Microservicio o módulo **conector de firma** (interfaz estable; implementaciones sustituibles).  
- Microservicio o módulo **almacén** (misma idea).  
- Integración con HCE del hospital vía API.  
- Hardware externo: puesto clínico estándar; opcionalmente tableta de firma en mostrador (no es el núcleo de la evaluación).

---

## 3. Por qué cada subcaracterística es esencial y crítica

No basta con “es importante en cualquier app”. Aquí el fallo tiene daño concreto:

1. **Reconocibilidad de la adecuación**  
   Si el clínico no reconoce en pocos segundos si el formulario es el de *consentimiento de anestesia* o el de *alta de quirófano*, puede firmar el documento equivocado. Eso es riesgo sanitario y legal. Por tanto, que la UI deje claro *para qué sirve* el formulario no es un detalle de usabilidad cosmética: es condición de uso seguro.

2. **Reusabilidad**  
   Sin bloques reutilizables y versionados, cada hospital o cada kit se construye desde cero. Se multiplican errores de cláusulas, retrasos de despliegue multi-centro y costes. ClinicForm no puede escalar ni garantizar coherencia legal si no reutiliza componentes; la reusabilidad es crítica para el modelo de negocio y para la calidad clínica del contenido.

3. **Reemplazabilidad**  
   Los hospitales cambian de proveedor de firma o pueden exigir sustituir el Hub. Si FormFit (o su conector de firma) no se puede reemplazar sin romper la HCE y los consentimientos ya firmados, el cliente queda atrapado o con huecos de cumplimiento. La capacidad de sustituir el módulo/producto es crítica en un mercado con pliegos y cambios de proveedor.

---

## 4. ISO/IEC 25040 — Actividad 1: Definir la evaluación

*(Tareas al estilo de la norma; consultar iso25000.com / 25040 para el enunciado exacto de cada tarea. Texto aplicable a este caso.)*

### Tarea 1.1 — Establecer los requisitos de la evaluación

Se evaluará la calidad de producto de **FormFit Hub** respecto a las tres subcaracterísticas anteriores, en el contexto de uso hospitalario (elección de formulario + despliegue de kit + cambio de conector de firma en entorno de prueba). Objetivo: decidir si el producto es **aceptable para piloto en tres centros** según umbrales de la Act. 2.  
Restricciones: sin acceso a producción real de pacientes; datos de prueba anonimizados; ventana de evaluación de 2 semanas de laboratorio + 1 semana de prueba de tarea con usuarios.

### Tarea 1.2 — Especificar los requisitos de la evaluación

Para cada subcaracterística se exige **una métrica primaria** (Act. 2) con umbral de aceptación. Nivel de rigor: **técnico intermedio** (medición repetible, no certificación formal completa). Criterio global: las tres métricas primarias en “aceptable”; si una cae en “no aceptable”, el piloto no se autoriza.

### Tarea 1.3 — Identificar las partes de la evaluación

| Rol | Quién |
|-----|--------|
| Solicitante | Dirección de producto de ClinicForm Kits |
| Evaluador | Consultor de calidad externo (equipo de evaluación) |
| Desarrollador | Equipo FormFit (facilita builds, logs, código de conectores) |
| Usuario representativo | 12 clínicos / admisiones de tres hospitales piloto (prueba de tarea) |
| Producto bajo evaluación | FormFit Hub v1.x (catálogo, bloques, conector firma A) |

### Tarea 1.4 — Definir el alcance y el rigor

- **Incluido:** UI de catálogo/vista previa; biblioteca de bloques; sustitución del conector de firma A → B en entorno de preproducción.  
- **Excluido:** calidad clínica del texto legal (revisión jurídica aparte); rendimiento bajo carga masiva; seguridad completa (salvo lo necesario para la prueba).  
- **Rigor:** mediciones con protocolo escrito, al menos dos repeticiones donde aplique; informe con limitaciones.

---

## 5. ISO/IEC 25040 — Actividad 2: Diseñar la evaluación

### Tabla de métricas (una por subcaracterística)

| Subcaracterística | Métrica | Fórmula / definición | Datos necesarios | Tipo de herramienta (sin marcas) | Condiciones de medida | Umbral / regla |
|-------------------|---------|----------------------|------------------|----------------------------------|------------------------|----------------|
| Reconocibilidad de la adecuación | **Tasa de elección correcta a tiempo** \(R\) | \( R = \frac{N_{ok}}{N} \times 100 \) donde \(N_{ok}\) = usuarios que eligen el formulario correcto en ≤ 10 s | Nº usuarios, aciertos, tiempos | Entorno de prueba de usabilidad + registro de clics/tiempos; guion de tarea | 12 usuarios; 3 tareas cada uno; pantalla de catálogo limpia; sin formación previa sobre FormFit (solo brief de 2 min) | \(R \ge 90\%\) aceptable; \(80 \le R < 90\) condicionado; \(R < 80\) no aceptable |
| Reusabilidad | **Ratio de reutilización de bloques** \(U\) | \( U = \frac{B_{re}}{B_{tot}} \) en formularios nuevos del periodo | Bloques nuevos vs reutilizados en 10 formularios de kit | Análisis estático / inventario de composición de plantillas (inspección de metadatos de bloques) + hoja de recuento | 10 formularios creados en el sprint de evaluación; misma biblioteca versionada | \(U \ge 0{,}70\) aceptable; \(0{,}50 \le U < 0{,}70\) condicionado; \(U < 0{,}50\) no aceptable |
| Reemplazabilidad | **Índice de sustitución del conector** \(S\) | \( S = 1 - \frac{F + 0{,}1 \cdot H}{F_{max}} \) con \(F\) fallos funcionales tras el cambio, \(H\) horas-persona de integración, \(F_{max}=10\) (tope de normalización) | Fallos en checklist, horas de integración | Checklist de pruebas de integración + registro de esfuerzo; entorno de preproducción | Sustituir conector firma A por B; misma API; 1 ciclo de pruebas de 8 casos | \(S \ge 0{,}80\) aceptable; \(0{,}60 \le S < 0{,}80\) condicionado; \(S < 0{,}60\) no aceptable |

**Valoración de resultados (diseño):** cada métrica se clasifica en aceptable / condicionado / no aceptable según la fila. Decisión de piloto: solo si las tres están en aceptable, o como máximo una en condicionado con plan de mitigación escrito. Herramientas descritas por **tipo** (no productos comerciales).

---

## 6. Ejemplo práctico (métrica de reconocibilidad)

### 6.1 Cómo se articula la toma de datos

1. Se preparan tres tareas: “Abrir el formulario de consentimiento de anestesia”, “Abrir checklist de quirófano”, “Abrir alta de hospitalización”.  
2. Cada usuario ve el catálogo FormFit; se cronometra hasta el clic de apertura del formulario que cree correcto.  
3. Un observador marca si el formulario abierto es el correcto.  
4. Se contabilizan \(N = 12 \times 3 = 36\) intentos.

### 6.2 Datos hipotéticos

- Intentos totales \(N = 36\).  
- Elecciones correctas en ≤ 10 s: \(N_{ok} = 31\).  
- (Los 5 restantes: 3 correctos pero > 10 s; 2 incorrectos.)

### 6.3 Cálculo

\[
R = \frac{31}{36} \times 100 \approx 86{,}1\%
\]

### 6.4 Criterio y decisión

Según umbral: \(80 \le R < 90\) → **condicionado**.  
**Decisión:** no autorizar piloto completo a tres centros; sí autorizar piloto acotado a un centro tras mejorar etiquetas/vista previa (mitigación), y repetir la prueba con objetivo \(R \ge 90\%\).

### 6.5 Limitaciones de la conclusión

- Muestra pequeña (12 usuarios); no representa todas las especialidades.  
- Entorno de laboratorio ≠ ruido de planta real.  
- El brief de 2 min puede inflar o reducir \(R\).  
- No mide la calidad del contenido del formulario, solo el reconocimiento de la adecuación en el catálogo.

---

## 7. Qué debe personalizar David (antes de entregar)

- [ ] Pegar **su** apartado DNI completo (documento + grupos + tabla).  
- [ ] Reescribir empresa/herramienta **con sus palabras** (puede basarse en esta idea u otra, siempre que las **mismas tres** subcaracterísticas sean críticas).  
- [ ] Completar Act. 1 y 2 alineadas a iso25000 / 25040 (tareas con sus nombres oficiales).  
- [ ] Revisar fórmulas y umbrales; cambiar números del ejemplo práctico.  
- [ ] No pegar este Markdown ni texto generado por IA como entrega.  
- [ ] ≤ 10 páginas; nombre `PEC2_APELLIDOS_NOMBRE.pdf`.  
- [ ] Sin marcas comerciales de herramientas.

---

## Apoyo en clase (pestañas)

- Enunciado PDF PEC-2  
- https://iso25000.com/ y página ISO 25040  
- Analogía proceso: https://agustinmarquez.dev/proceso  
- Analogía umbral: https://agustinmarquez.dev/clases/java/test  
- Guión de tiempos: [`clase-pec2-calidad-uned.md`](clase-pec2-calidad-uned.md)
