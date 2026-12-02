# POTENCIA

Sitio institucional de María Eugenia Talerico y plataforma pública de POTENCIA en la provincia de Buenos Aires.

## Identidad visual

- Marca principal: POTENCIA.
- Descriptor territorial: Bonaerense, cuando corresponda.
- Identidad basada en el logotipo suministrado: blanco, bordó (#A7192C) y negro.
- No utilizar una estética tecnológica azul ni alterar la marca.

## Primera versión del sitio

Sitio estático, responsive y accesible, sin backend ni dependencias de base de datos.

- Portada institucional y presentación biográfica.
- Observatorio Republicano IA: estructura visual inicial para mapa electoral y Radar de Transparencia.
- Radar Legislativo: sección inicial identificada como en preparación.
- María Eugenia en los medios: video y declaraciones atribuidas a Noticias & Protagonistas (2 de diciembre de 2026).
- Prensa: estructura para comunicados, biografía, fotografías y contacto.
- Navegación móvil y enlaces a las tres cuentas de X proporcionadas.

## Archivos

- index.html: estructura y contenido.
- styles.css: identidad visual y diseño responsive.
- script.js: navegación móvil.
- assets/potencia-logo.svg: versión vectorial web basada en el logotipo suministrado.
- assets/potencia-isotipo.svg: isotipo para favicon y recursos gráficos.

## Fuentes oficiales identificadas

Se documentó un primer conjunto de fuentes para desarrollar el mapa electoral y el Radar Legislativo. El inventario, el alcance y las limitaciones se encuentran en [DATA_SOURCES.md](DATA_SOURCES.md). Las fuentes deben volver a verificarse al momento de cada importación.

La portada ahora enlaza la ficha oficial de cartografía electoral IDEBA / IGN y distingue explícitamente la maqueta conceptual de un mapa geográfico operativo. No se publican límites territoriales hasta validar el archivo y sus geometrías.

Las páginas públicas del Observatorio ya cuentan con versiones HTML adaptadas a la identidad visual del sitio: `observatorio/metodologia.html` y `observatorio/fuentes.html`. Los documentos Markdown originales se conservan como registro técnico editable.

## Metodología pública

Se incorporó `RADAR_METODOLOGIA.md` como documento de diseño. Explicita los estados de evidencia, la ficha mínima de cada indicador, los límites de comparación y las condiciones previas para cualquier ranking. No contiene mediciones ni calificaciones: el Radar sigue en etapa metodológica.

## Criterios del Observatorio

- El mapa electoral deberá utilizar geometrías y resultados provenientes de fuentes oficiales identificadas.
- Cada indicador deberá incluir fuente, fecha de actualización, alcance y metodología.
- “Sin datos disponibles” no equivale a incumplimiento.
- No publicar rankings sin metodología pública, comparable y auditable.
- La IA deberá citar documentos consultados y reconocer incertidumbre.
- No inferir preferencias políticas individuales ni crear perfiles sensibles.

## Próximas etapas

1. Incorporar fotografía oficial de María Eugenia Talerico y materiales de prensa validados.
2. Integrar el mapa electoral navegable con datos y geometrías oficiales.
3. Publicar la metodología del Radar de Transparencia y su catálogo de fuentes.
4. Desarrollar Radar Legislativo con fuentes parlamentarias oficiales.
5. Habilitar contacto y newsletter con correo confirmado, consentimiento, confirmación y baja sencilla.
6. Incorporar IA documental cuando exista un repositorio documental confiable y trazable.

## Pendientes de validación

- Fotografía oficial de María Eugenia Talerico.
- Correo institucional de prensa.
- URLs oficiales verificadas de Instagram, LinkedIn, YouTube y Facebook.
- Materiales de prensa y textos institucionales aprobados.
- Fuentes, geometrías y datasets oficiales para los módulos territoriales y legislativos.

## Supabase y servicios externos

No se conecta Supabase en esta etapa. POTENCIA requiere un proyecto independiente y autorización explícita antes de integrar servicios pagos o credenciales. No reutilizar el proyecto de Comunicadores Libres. No guardar secretos en el repositorio.

## Publicación

Se incorporó un workflow de GitHub Pages. Para activarlo, configurar GitHub Pages en Settings → Pages y seleccionar **GitHub Actions** como fuente de publicación.

## Validación automática

Antes de cada publicación, GitHub Actions ejecuta `node scripts/validate-site.mjs`. La comprobación revisa IDs duplicados, destinos de anclas internas, existencia de recursos locales, enlaces externos abiertos en pestaña nueva con atributos seguros, atributos `alt` de imágenes, título accesible del video y presencia de las secciones institucionales requeridas. Si encuentra un error, detiene el despliegue para evitar publicar una versión rota.
