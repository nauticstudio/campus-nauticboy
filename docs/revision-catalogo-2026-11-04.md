# Revisión técnica — 4 de noviembre de 2026

## Incidente confirmado

La consulta de la base configurada en `.env.local` confirmó que FabFilter existe y que el producto publicado `Total Bundle` (`total-bundle`) pertenece a Newfangled Audio. El índice único global del slug impedía crear un producto homónimo bajo FabFilter. No se modificaron esos registros: pertenecer a otro fabricante no convierte un producto en un duplicado.

La identidad correcta es `(manufacturer_id, slug)`. Las URLs existentes ya incluyen ambos componentes y no necesitan cambiar.

## Cambios

- Migración `00009_software_product_slug_per_manufacturer.sql`: unicidad por fabricante y protección de productos ante el borrado de su fabricante. No elimina ni reasigna registros. Es transaccional.
- Esquemas de instalación y conflictos del seed actualizados para la nueva clave.
- Duplicados de fabricante o producto ofrecen un enlace al registro existente. Nunca se sobrescribe una fila para resolver un conflicto.
- Los administradores pueden localizar y editar productos no publicados; la consulta privilegiada exige autorización en servidor. Los alumnos siguen viendo solo publicados.
- Los errores de consulta del catálogo y del detalle dejan de convertirse en catálogos vacíos o falsos 404.
- Las mutaciones actualizan la categoría Plugins y las páginas de detalle.
- Se puede crear el primer fabricante cuando la lista está vacía.
- Los formularios de creación presentan el error dentro del diálogo y liberan el estado de carga también ante errores de transporte.
- La acción de borrado impide eliminar un fabricante con productos; la clave foránea también evita la carrera con inserciones concurrentes tras aplicar la migración.
- Los dos guards administrativos rechazan cuentas que no estén activas antes de crear el cliente service-role.
- Roles, estados e identificadores de usuario se validan en servidor. La subida valida el cuerpo JSON y devuelve errores controlados ante fallos de Drive.

## Verificación y alcance

- Trece pruebas de regresión: duplicados, rutas de invalidación, entradas inválidas, permisos administrativos, visibilidad por rol, errores de lectura y protección del borrado.
- TypeScript y compilación de producción.
- ESLint general del proyecto y revisión de las rutas API, acciones administrativas, guards, consultas del catálogo y esquemas relacionados.
- ESLint de los archivos modificados: sin errores; el detalle de software conserva advertencias previas sobre imágenes.

Esta es una revisión técnica general con correcciones concentradas en fallos comprobados; no certifica cada flujo del proyecto ni todas las políticas instaladas en la base remota.

## Pendientes

1. Aplicar la migración 00009 en Supabase antes de crear los productos homónimos. El entorno disponible tiene una clave de API service-role, pero carece de conexión SQL, CLI de Supabase y token de administración; esa clave de API no permite ejecutar DDL. No se ha aplicado la migración ni se ha desplegado el código.
2. La ejecución inicial de ESLint global detectó 31 errores y 116 advertencias, incluidos scripts de habilidades de terceros. Se corrigieron tres errores de tipado en archivos tocados; quedan errores previos en recursos, colecciones, Academy, CourseEditor y otros modales (tipos `any`, efectos de React e impureza durante render). No se silenciaron reglas ni se reescribieron esos módulos.
3. No se ejecutó una prueba visual con sesión administrativa ni una integración SQL de la migración. Las pruebas automatizadas de base de datos usan respuestas simuladas; la consulta del incidente sí fue contra la base conectada.

## Estado de aplicación (4/11/2026, 14:51)

- ESLint global sin errores (`npm run lint`): se excluyen `.dsh/`, `.impeccable/` y `skills/` como código de terceros, y los tests CommonJS quedan cubiertos por la configuración.
- `npm test` ejecuta las 13 pruebas de regresión.
- Tipos reales y estado de formularios sin efectos en Academy, categorías, recursos, colecciones, CourseEditor y los modales de software.
- El autor de los commits se alinea con la cuenta de Vercel: los deployments estaban bloqueados desde `3552f0d` y la producción quedó congelada en `6bc8fa3`.
- Pendiente de verificación: migración `00009` en el proyecto Supabase `njiogelciephhpmfaptf`. Al momento de este documento la sonda seguía devolviendo `42P10` y la constraint global `software_products_slug_key` seguía activa.
