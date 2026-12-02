# Registro inicial de fuentes oficiales

Revisión documental: 2 de diciembre de 2026.

Este registro identifica fuentes primarias potenciales para el Observatorio Republicano IA y el Radar Legislativo. La inclusión de una fuente no implica que todos sus datos estén actualizados, completos o listos para publicarse. Antes de cada importación deben verificarse el archivo concreto, su fecha, cobertura, licencia, identificadores y condiciones de uso.

## 1. Cartografía electoral bonaerense

### Catálogo de Datos Abiertos de la Provincia de Buenos Aires — Secciones electorales

https://catalogo.datos.gba.gob.ar/dataset/secciones-electorales

- Organismo/responsable indicado: IDEBA / IGN.
- El catálogo describe las secciones electorales y su relación con los partidos bonaerenses.
- Ofrece recursos cartográficos en Shapefile, GeoJSON y KML, con referencia EPSG:4326 / WGS 84.
- También publica listados en CSV y XLS.
- La ficha general del dataset declara licencia Creative Commons Attribution 4.0 y fecha de actualización del conjunto: 14 de agosto de 2026.
- La ficha específica del recurso cartográfico indica como último cambio el 4 de noviembre de 2026. Se conservan ambas fechas porque describen niveles distintos de metadatos.
- Recurso cartográfico consultado: https://catalogo.datos.gba.gob.ar/dataset/secciones-electorales/archivo/8f3acc5e-a6ed-43eb-bba0-0c1dea304941
- La ficha del recurso ofrece un archivo ZIP con Shapefile, GeoJSON y KML en EPSG:4326 / WGS 84. La descarga del archivo no pudo verificarse en este entorno; por eso todavía no se integra ninguna geometría al sitio.

Fuente primaria de servicios geográficos indicada por el catálogo:
https://geoserver.ideba.gba.gob.ar/geoserver/wfs

Referencia de la Junta Electoral bonaerense:
https://www.juntaelectoral.gba.gov.ar/mapa-provincia-bsas.php

### Sistema de Información Geográfica Electoral de la Cámara Nacional Electoral

https://www.padron.gov.ar/cne_sige/

- Permite consultar capas de distritos, secciones y circuitos electorales, entre otras capas.
- Debe verificarse qué capas se pueden descargar o consumir de forma estable y cuáles corresponden a edición o consulta visual.

## 2. Resultados electorales

### Dirección Nacional Electoral — Sistema de Publicación de Resultados Electorales

https://www.argentina.gob.ar/dine/resultados-electorales

Sistema de consulta:
https://resultados.mininterior.gob.ar/

Documentación para desarrolladores:
https://resultados.mininterior.gob.ar/desarrollo

- La DINE informa que el sistema ofrece consulta, informes y descargas CSV, además de documentación de API.
- La cobertura incluye resultados provisorios de elecciones nacionales y, cuando corresponde por adhesión a la ley de simultaneidad, resultados provinciales o locales.
- No debe asumirse que todos los comicios provinciales están cubiertos.
- Los resultados provisorios deben identificarse como tales. Para análisis históricos definitivos, contrastar con escrutinios oficiales definitivos de la autoridad electoral competente.

## 3. Actividad legislativa bonaerense

### Cámara de Diputados de la Provincia de Buenos Aires — Portal de datos públicos

https://portal.hcdiputados-ba.gov.ar/

El portal publica conjuntos de datos sobre diputados provinciales, normativas, sesiones y comisiones permanentes.

Conjunto de datos de sesiones:
https://portal.hcdiputados-ba.gov.ar/dataset/sesiones

- Incluye recursos CSV sobre libros diarios de sesión, órdenes del día, resúmenes y asuntos entrados.
- La ficha consultada muestra información de actualización que debe revisarse antes de construir indicadores de actualidad.
- Verificar periodicidad real, fechas de los últimos registros, estructura de identificadores y consistencia entre conjuntos.

### Honorable Senado de la Provincia de Buenos Aires — Secretaría Legislativa

https://legislativa.senado-ba.gov.ar/

- Ofrece buscadores de leyes y proyectos, acuerdos, comisiones, sesiones y agenda legislativa.
- Es una fuente primaria para la actividad del Senado; verificar mecanismos de consulta, descarga y condiciones de reutilización antes de automatizar.

## 4. Reglas de integración

1. Conservar la URL de origen, organismo, fecha de consulta, fecha del dato, licencia y versión del archivo.
2. No mezclar resultados provisorios con definitivos sin distinguirlos explícitamente.
3. Normalizar nombres de municipios, secciones y categorías mediante identificadores estables; conservar siempre el valor original de la fuente.
4. No inferir datos faltantes ni convertir ausencia de registros en una calificación negativa.
5. Publicar la metodología, los cambios de versión y los límites de comparabilidad.
6. Mantener trazabilidad hasta el documento o conjunto de datos primario.

## 5. Próximo trabajo técnico

- Descargar y revisar los metadatos del GeoJSON de secciones electorales.
- Comprobar geometrías, validez topológica, identificadores y correspondencia con partidos/municipios.
- Obtener una muestra de resultados DINE y comprobar el nivel de desagregación geográfica realmente disponible para cada elección.
- Auditar las fechas y los esquemas de los CSV legislativos antes de definir indicadores.
- No conectar base de datos ni servicios pagos hasta contar con fuentes verificadas y autorización para el proyecto Supabase independiente de POTENCIA.