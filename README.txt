TRANSDERSAL GAMES — INICIO RÁPIDO

1. Copia index.html, css/, js/, assets/ y catalogo.json a la raíz de la rama que publicarás con GitHub Pages.
2. Conserva tu catalogo.json actual: este sitio ya está adaptado a su estructura.
3. En GitHub: Settings > Pages > Deploy from a branch > main > /(root) > Save.
4. Espera a que termine el workflow de Pages.
5. Abre: https://holapatixe.github.io/Trandersal-Games/

ESTRUCTURA DEL CATÁLOGO
El JavaScript lee el arreglo "juegos" dentro de catalogo.json.
Campos usados:
- nombre: título visible
- descripcion: descripción corta
- estado: available, beta, coming_soon o development
- portada: URL de la imagen de portada
- version: versión del juego
- genero: género
- fecha_lanzamiento: fecha de lanzamiento
- enlace_distribucion: enlace de descarga o información

También conserva los campos banner, tamaño_bytes, sha256 e informacion_adicional en el JSON; por ahora la tarjeta principal no los muestra.

ESTADOS
- available: muestra "Disponible" y el botón "Descargar".
- beta: muestra "Beta".
- coming_soon: muestra "Próximamente".
- development: muestra "En desarrollo".

IMPORTANTE
- catalogo.json debe estar en la misma carpeta que index.html.
- Los nombres de archivos y carpetas distinguen mayúsculas/minúsculas.
- GitHub Pages es estático. El catálogo se actualiza al subir cambios al JSON.
- El enlace de distribución debe apuntar a un archivo descargable accesible públicamente.
