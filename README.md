# Q Echegaray

Vista ejecutiva de la oficina 615. Desarrollo de Alexis Casas.

## Probar en una computadora

1. Descomprime el proyecto y abre la carpeta en VS Code mediante **Archivo → Abrir carpeta**.
2. Abre `index.html` en Chrome o Edge. Puedes usar doble clic desde el explorador de archivos.
3. Pulsa **Elegir archivo de corte** y selecciona `Corte_Echegaray.json` desde una carpeta privada externa al repositorio. El archivo incluye los cuatro informes PDF.
4. Al recargar la página, vuelve a elegir el corte. Solo el tema visual se guarda entre sesiones.

El lector utiliza HTML, CSS y JavaScript sin dependencias. El JSON se procesa en la pestaña actual y la política de contenido bloquea conexiones de datos desde la aplicación. Los importes y las oficinas provienen de un corte de demostración fijo de 2026.

## Recorrido para dirección

- **Cobranza → Día**. Elige el 3 de diciembre de 2026. Cambia entre el día anterior, el mismo día del año previo y otra fecha. En 2025 solo aparecen las comparaciones disponibles. Toca el nombre de una empresa o agente para abrir su ficha.
- **Cobranza → 6 meses**. Consulta junio a noviembre de 2026. Los accesos rápidos de semana, mes y año toman como referencia la última fecha comercial. Para otros intervalos utiliza **Fechas y comparativa**.
- **Oficinas**. Cambia de zona o de concepto y busca una oficina. El ranking se calcula con el consolidado mensual. El detalle de cobranza utiliza la prima neta de SISE. La campana muestra las fuentes y su diferencia.
- **Reservas**. Selecciona el mes y luego el día. Se muestra inicialmente el último corte del mes. El primer corte histórico muestra el saldo inicial. Cada variación se compara con el corte disponible anterior, incluso si pertenece a otro mes. Los días sin detalle validado se omiten.
- **Informes**. Abre o descarga un PDF. Estos documentos tienen periodos fijos e independientes de los filtros.

## Publicar la interfaz en GitHub Pages

Usa únicamente la carpeta del código. El HTML autónomo con datos, el JSON, los PDF reales y las fuentes internas deben permanecer fuera de esta carpeta. Al subir archivos desde la web, revisa la lista completa incluso si existe un archivo de exclusiones de Git.

1. Crea un repositorio en GitHub con el nombre `q-echegaray`. Para Pages con GitHub Free personal, el repositorio debe ser público. Si se requiere mantener el código privado, utiliza la copia local o un alojamiento corporativo.
2. Pulsa **Add file → Upload files**. Sube el contenido descomprimido, con `index.html` en la raíz de la rama `main`. Confirma con **Commit changes**.
3. En **Settings → Pages → Build and deployment** elige **Deploy from a branch**, rama **main** y carpeta **/(root)**. Guarda.
4. Abre la URL que indica Pages. Habitualmente sigue el formato `https://USUARIO.github.io/q-echegaray/`.
5. Para la presentación en iPhone, abre esa URL en Safari, toca **Elegir archivo de corte** y selecciona el JSON desde Archivos, si la política de la oficina lo permite. Puedes añadir la URL a la pantalla de inicio. Cada dispositivo necesita acceso al corte para mostrar las cifras.
6. Los cambios que confirmes en la rama publicada actualizarán la interfaz. Para cambiar el contenido, selecciona otro corte compatible en el dispositivo.

El sitio estático ofrece el lector a quien conozca la URL. Cualquier persona que obtenga el JSON o el HTML autónomo puede ver todo su contenido. Usa el lector de una versión controlada por ti. Un cambio en el código publicado también puede cambiar cómo se trata el archivo seleccionado.

## Edición y archivo autónomo

- `index.html` contiene la estructura, los metadatos y la política de contenido.
- `q.css` establece los colores, la tipografía y el diseño móvil.
- `app.js` incluye los filtros, comparaciones, gráficas, tarjetas y el lector de datos.
- `q.svg` e `icon.png` son los iconos de la demo.
- `portable.py` permite generar una nueva copia autónoma con datos después de editar la interfaz. Requiere Python 3.10 o posterior únicamente para empaquetar.

Desde la carpeta del proyecto, con el JSON un nivel arriba, ejecuta en Windows

```sh
py portable.py ../Corte_Echegaray.json ../Q_Echegaray_local.html
```

En macOS o Linux utiliza `python3` en lugar de `py`. Elige un nombre nuevo en cada generación. El empaquetador espera conservar las referencias a los archivos y al elemento snapshot de index.html.

## Alcance

El formato v1 incluye days, moves, agents, offices, res y reports. Cobranza, producción y movimientos comerciales utilizan centavos enteros. En res los importes están en pesos. El adaptador de esta demo corresponde al calendario 2025–2026 y al cierre comercial del 7 de diciembre de 2026. Para avanzar el cierre hay que cambiar el exportador y las referencias de periodo de la interfaz. La carga habitual del Excel, el envío de notificaciones y el acceso por cuentas de la oficina corresponden a la siguiente etapa.

Para un piloto compartido, el proceso de Python puede generar una versión de lectura y sus PDF en almacenamiento privado. Un servicio en Cloud Run puede servir la interfaz y los datos después de verificar la identidad y los permisos. La instancia de análisis puede seguir utilizando Parquet y DuckDB.
