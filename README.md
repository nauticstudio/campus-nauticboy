# Nautic Campus

Plataforma privada de formación musical para alumnos de **Nautic Boy Academy**.

Nautic Campus reúne en un solo lugar los cursos, el material de clase y las herramientas que un alumno necesita para producir. El acceso es por invitación y está reservado a alumnos activos de la academia.

---

## Qué incluye

- **Cursos y colecciones.** Programas organizados por categoría, con sus módulos y recursos.
- **Material de clase.** Proyectos, stems, revisiones y archivos trabajados en cada sesión, disponibles para descargar.
- **Catálogo de software.** Fabricantes, productos y recursos del ecosistema de producción musical.
- **Seguimiento personal.** Favoritos, progreso y material propio del alumno.
- **Novedades.** Anuncios y actualizaciones publicados por la academia.

## Acceso

- El alta es **solo por invitación**: un administrador habilita el correo del alumno y este recibe un enlace de acceso de un solo uso.
- No hay registro público ni contraseñas.
- Existen dos roles, alumno y administrador, con permisos distintos sobre el contenido y la gestión del campus.
- Una cuenta suspendida pierde el acceso de inmediato.

## Experiencia

- Interfaz en español, con tema oscuro y una única seña de marca.
- Diseñada para usarse en una sesión de estudio: dense en el material, silenciosa en el resto.
- Web responsive; no se distribuye como aplicación nativa.
- Atajos de teclado para buscar y navegar sin soltar el teclado.

## Requisitos de desarrollo

- Node.js 20 o superior
- npm

```bash
npm install
npm run dev
```

Los hooks locales viven en `.githooks/`. Actívalos una vez por clon:

```bash
git config core.hooksPath .githooks
```

La configuración de entorno se gestiona de forma privada y no se distribuye con el repositorio. Sin ella, la aplicación arranca en modo limitado y las funciones que dependen de servicios externos no están disponibles.

## Estado

Proyecto privado en desarrollo activo. Las versiones publicadas corresponden a la rama `main`.

## Soporte

Para acceso, incidencias o consultas sobre la plataforma, utiliza los canales oficiales de Nautic Boy Academy.

## Propiedad y licencia

Software propietario. Todos los derechos reservados.

No se concede licencia de uso, copia, modificación ni distribución de este código. El contenido, los materiales didácticos, la marca **Nautic Campus** y la identidad de **Nautic Boy Academy** son propiedad de sus titulares y no pueden reutilizarse sin autorización expresa.

---

© Nautic Boy Academy
