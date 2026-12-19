# Manuales de petróleo en español

Cinco documentos públicos para la demo de RAG y como respaldo para quien no traiga sus propios PDF. Todos tienen texto (no son escaneos): se leyeron con pypdf.

En total: 204 páginas, 7,4 MB y unos 335.000 caracteres de texto.

| Archivo | Título | Emisor | Año | Páginas | Caracteres |
|---|---|---|---|---|---|
| reglamento_ambiental_hidrocarburos_ecuador.pdf | Reglamento Sustitutivo del Reglamento Ambiental para las Operaciones Hidrocarburíferas en el Ecuador (Decreto Ejecutivo 1215) | Presidencia de la República del Ecuador | 2001 | 83 | 204.599 |
| seguridad_limpieza_derrames_petroleo.pdf | Seguridad y concienciación de salud para trabajadores de limpieza de derrames de petróleo (OSHA 3391) | NIEHS (Institutos Nacionales de Salud de EE. UU.) con OSHA | 2010 | 108 | 76.861 |
| alerta_retroceso_llama_baterias_tanques.pdf | Alerta de peligro. Baterías de tanques de campos petrolíferos: prevención de explosiones por retroceso de llama de la antorcha (HA-4520) | OSHA, Departamento de Trabajo de EE. UU. | 2026 | 4 | 15.596 |
| silice_fracturacion_hidraulica.pdf | Exposición de los trabajadores a la sílice al realizar operaciones de fracturación hidráulica (HA-3567) | OSHA y NIOSH | 2012 | 8 | 35.272 |
| sulfuro_de_hidrogeno_h2s.pdf | Sulfuro de hidrógeno (H2S). Datos rápidos | OSHA, Departamento de Trabajo de EE. UU. | sin fecha | 1 | 2.484 |

Los caracteres se contaron con pypdf, juntando los espacios repetidos.

## De dónde salió cada uno

- **Reglamento ambiental (Ecuador).** https://faolex.fao.org/docs/pdf/ecu79497.pdf (FAOLEX, la base de legislación de la FAO). Firmado en Quito el 2 de febrero de 2001. Es la versión de 2001: después hubo reformas y normas nuevas, así que sirve como material de clase, no como texto vigente para decidir nada.
- **Limpieza de derrames.** https://www.osha.gov/Publications/spanish-oil-spill.pdf (también aparece en el Programa de Capacitación de Trabajadores del NIEHS). Versión 5, mayo de 2010, escrita a raíz del derrame del golfo de México.
- **Retroceso de llama.** https://www.osha.gov/sites/default/files/publications/OSHA4520.pdf. Al pie dice DTSEM 09/2026.
- **Sílice en fracturación.** https://www.osha.gov/sites/default/files/publications/OSHA_HA-3567.pdf. Al pie dice DTSEM 12/2012.
- **H2S.** Hoja rápida de OSHA en español, publicada en osha.gov.

Nota: osha.gov responde 403 a las descargas automáticas (curl). Desde un navegador las rutas abren normalmente.

## Por qué se pueden repartir

- **Reglamento de Ecuador.** Es un decreto publicado en el Registro Oficial. La ley de propiedad intelectual de Ecuador (Código Ingenios) no protege con derechos de autor las disposiciones legales y reglamentarias ni los actos de los organismos públicos.
- **Documentos de OSHA, NIOSH y NIEHS.** Son obras del gobierno federal de EE. UU. y por ley (17 U.S.C. § 105) no tienen derechos de autor. El folleto de derrames lo dice en la página 5: "El material contenido en esta publicación es de dominio público y puede ser reproducido, total o parcialmente, sin permiso".

No se incluyeron documentos de API, IOGP ni de otras asociaciones de la industria, porque sus licencias no permiten repartirlos.
