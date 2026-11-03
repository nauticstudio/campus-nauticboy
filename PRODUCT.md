# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primario:** alumnos ya matriculados en Nautic Boy Academy, que estudian producción musical y usan el campus como acceso permanente al material de sus cursos.

- Entran con un enlace mágico al correo con el que fueron invitados; no hay registro abierto. Un correo que no fue invitado por un admin no existe en el sistema.
- Trabajan en sesiones de estudio, muchas veces con el DAW abierto, buscando un archivo concreto (plantilla, librería, stems, installer) más que explorando.
- **Secundario:** un admin (staff interno de la academia) que invita alumnos, publica cursos/módulos, sube material a Drive y gestiona roles y estados.

## Product Purpose

Es el campus virtual privado de Nautic Boy Academy: concentra los cursos, el material de clase pesado y el catálogo de software que necesita un alumno de producción musical, con acceso restringido a alumnos activos.

El éxito significa: un alumno activo encuentra y descarga lo que su curso necesita sin fricción, y la academia puede servir archivos multi-gigabyte sin pagar infraestructura.

## Positioning

El mecanismo propio es **Google Drive como storage real con control de acceso verificado en el servidor**: los archivos nunca pasan por el servidor de Next.js (uploads resumibles *Direct-to-Drive*) y las descargas se autorizan en dos pasos —sesión válida, rol activo, recurso publicado— antes de firmar una URL de corta duración.

De ahí se sigue lo que otra plataforma no puede copiar tal cual: servir material pesado de una academia real dentro de los free tiers de Vercel, Supabase y Google Drive, con permisos por alumno en vez de links públicos de Drive.

## Operating Context

- Uso principal en escritorio durante sesiones de producción; consulta rápida de material desde el móvil en el estudio o fuera de casa.
- El material vive en Drive bajo una carpeta raíz; Postgres guarda solo metadatos (título, tamaño, `drive_file_id`, permisos). La app no almacena binarios.
- Las descargas se hacen por streaming, sin cargar el archivo completo en memoria.
- La copia actual de la interfaz y de los mensajes de error está en español rioplatense. Esto describe el estado actual, no una restricción confirmada: no se acordó cerrar el producto a un solo idioma.
- La academia comunica las novedades por el campus (`/updates`, anuncios), no por correo masivo.

## Capabilities and Constraints

**Capacidades confirmadas**

- Autenticación por enlace mágico (Supabase Auth) con `shouldCreateUser: false`; las altas ocurren solo por invitación de un admin.
- Roles `admin` y `student` con estado `active` / `suspended` en `profiles`, aplicados con RLS de Postgres y guardas de servidor (`requireUser`, `requireAdmin`, `checkAdmin`).
- Cursos con módulos, colecciones de recursos, material de clase, categorías y portadas; visibilidad gobernada por `is_published`.
- Catálogo de software por fabricante y producto, con recursos asociados.
- Favoritos, progreso, anuncios, actualizaciones y "mi material".
- Subida resumible directa a Drive desde el navegador; descarga autorizada y verificada.

**Restricciones durables**

- **Costo cero perpetuo:** el producto debe caber en Vercel Hobby, Supabase Free y la cuota de Google Drive. Cualquier decisión que consuma ancho de banda o almacenamiento pagado rompe el modelo.
- **Web responsive únicamente:** no hay app nativa ni wrapper; iOS y Android se atienden como web móvil.
- **RBAC estricto con RLS:** las mutaciones sensibles pasan por Server Actions o Route Handlers; el cliente nunca escribe `profiles` ni firma accesos a Drive. La UI que muestra un botón no es frontera de seguridad.
- **Scopes mínimos de Drive:** solo `drive.file`; la app nunca pide acceso al Drive completo.
- **Metadatos en Postgres, binarios en Drive:** ninguna decisión debe reintroducir archivos pesados en la base de datos.

**Sin decidir**

- Idioma de la interfaz a futuro (hoy español, sin i18n).
- Precios, planes, certificaciones o cualquier afirmación comercial: no existen en el producto y no deben inventarse.

## Brand Commitments

- Nombre del producto: **Nautic Campus**; marca madre: **Nautic Boy Academy**.
- Posicionamiento verbal: "campus virtual de producción musical" de una academia real, no un marketplace.
- Sistema de diseño **Nautic v4 — Dark macOS Pro** vigente: grafito nocturno, un solo acento coral `#ff6213`, tipografía del sistema (SF Pro), materiales translúcidos reservados a toolbar/dock/menús/hojas, sin glow ni pixel-grids. Tokens en `src/app/globals.css`. Cualquier guía visual de terceros queda subordinada a este sistema.
- Tono de la interfaz: directo y profesional, en segunda persona, sin marketing inflado dentro del área privada.

## Evidence on Hand

- Código y datos reales del producto: `src/app`, `src/components`, `supabase/seed.sql`, `supabase/software_schema.sql`.
- Catálogo de software y categorías en `supabase/software_full_seed.sql`.
- Plan de refinamiento UI/UX previo en `docs/UI_UX_PREMIUM_REFINEMENT_PLAN.md` (documento de trabajo, no promesa pública).
- README técnico con la arquitectura de almacenamiento y los guardrails de costo.

**Ausencias que el trabajo futuro no debe rellenar:** no hay testimonios de alumnos, casos de estudio, cifras de resultados, precios, logos de clientes ni métricas de uso verificadas. Si un diseño necesita prueba social, se pide al usuario en vez de inventarla.

## Product Principles

1. **El acceso es el producto.** Si un alumno activo puede encontrar y bajar su material, el campus cumple; todo lo demás es soporte.
2. **La autorización se verifica en el servidor, siempre.** Ninguna decisión de UI puede convertirse en la única barrera de un recurso.
3. **El peso vive en Drive.** Vercel y Postgres solo mueven metadatos y sesiones.
4. **Cero costo es una restricción de diseño, no una meta.** Cada feature se evalúa contra los límites de los free tiers.
5. **Instrumento, no escaparate.** La interfaz debe desaparecer frente al contenido y al archivo que el alumno vino a buscar.

## Accessibility & Inclusion

No se estableció un estándar formal ni necesidades específicas de usuarios. La implementación actual apunta a contraste alto, foco visible por teclado y controles con `aria-label`; trátese como estado existente y no como certificación WCAG.
