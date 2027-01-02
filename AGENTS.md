# Guia para mantener el juego

Sirve para personas y para agentes de IA. Si cambias algo de lo que se explica aca, actualiza este archivo en el mismo cambio.

## Que es

Juego por turnos de 2 a 8 pinguinos, en el navegador, sin servidor y sin compilar. HTML, CSS y modulos JS que se sirven tal cual desde GitHub Pages. Los jugadores se conectan entre si por WebRTC y cada equipo corre la misma simulacion: por la red solo viajan las teclas y los disparos.

## Reglas del proyecto

- Todo gratis: sin niveles, monedas, compras ni publicidad.
- Sin servidor propio y sin paso de compilacion. Nada de `npm install` para jugar.
- La busqueda publica no lleva bots. El mapa y el modo salen al azar en una ruleta, sin votacion: la mitad de las veces normal y la otra mitad un solo modificador. En las salas privadas los elige quien crea la sala.
- El turno dura 20 segundos siempre (`RG_TURNO`), salvo que el creador de una sala privada elija otro.
- Codigo sin comentarios, con nombres cortos y prefijo por archivo (`RG_` reglas, `MU_` mundo, `MP_` mapas, `VS_` vista, `FN_` fondo, `PA_` partida). Textos del juego sin acentos.
- Cambios chicos: editar lo necesario, no reescribir archivos.
- Este juego comparte salas con otro: el motor es el mismo archivo por archivo en los dos repos. Antes de tocar `src/`, `lib/`, `mapas/` o `tools/`, lee "Dos juegos, un motor".
- Solo recursos con licencia que permita redistribuir. Autor, enlace y licencia van en el `LICENCIA.md` de su carpeta.

## Archivos

| Archivo | Que hace |
|---|---|
| `index.html`, `src/estilo.css` | La pagina y su estilo. El enlace `#CA` (Mas juegos) sale solo con el menu abierto, por CSS, para no tocar el motor |
| `src/Entra.js` | Arranque, menus, controles de teclado, mouse, tactil y mando, y textos |
| `src/Partida.js` | Sala, quien juega, envio de jugadas, copia de la partida para quien entra, control de trampas |
| `src/Mundo.js` | La simulacion: fisica, armas, terreno que se rompe, turnos, agua, puntos |
| `src/Reglas.js` | Numeros: armas, tiempos, vida, opciones de sala |
| `src/Mapas.js` | Arma los mapas nuevos y los mapas al azar |
| `src/Bot.js` | Los pinguinos de la practica |
| `src/Editor.js` | El editor de mapas. Se baja solo cuando se abre |
| `src/Repite.js` | Muestra una jugada guardada y graba su video. Se baja solo cuando se abre |
| `src/Revisa.js` | Revisa todo lo que llega de otros jugadores o de un archivo |
| `src/Piel.js` | Propio de cada juego: nombre, textos, armas (nombre y frase), emotes, colores, letras y clave de guardado |
| `src/Pose.js` | Propio de cada juego: como se arma y se mueve el pinguino |
| `src/Lamina.js` | Hojas de dibujos |
| `src/Vista.js` | Dibujo con PixiJS: terreno, pinguinos, efectos, camara |
| `src/Fondo.js` | Cielos y paisajes de los temas nuevos, dibujados por codigo |
| `src/Agua.js` | Agua, lava y brea con WebGL |
| `src/Guarda.js` | Recarga si el navegador mezclo archivos de dos versiones |
| `src/Ruleta.js` | La animacion que muestra el mapa y el modo sorteados |
| `src/Emote.js` | Emotes con video: baja, muestra y hace sonar los de `emotes/` |
| `src/Sonido.js`, `src/Mando.js`, `src/Local.js` | Sonido, mando y vibracion, red de mentira para probar en una sola maquina |
| `lib/` | Librerias: temporizador (`Pulso.js`, `hilo.js`), Rapier, PixiJS, Clipper |
| `mapas/` | Un archivo por mapa nuevo |
| `emotes/` | Videos cortos con sonido: los emotes de este juego. No es motor, el otro juego usa dibujos |
| `tools/emotes.mjs` | Arma `emotes/emotes.json` y la imagen de cada boton. Corre solo al publicar |
| `recursos/nuevos.json` | Lo genera `tools/mapas.mjs` con lo que hay en `mapas/`. No se edita a mano |
| `recursos/temas.json` | Los temas: texturas, cielo, fondo, liquido, clima |
| `recursos/texturas/` | Texturas CC0 de Poly Haven |
| `recursos/fondos/` | Fotos panoramicas CC0 de Poly Haven |
| `sw.js` | Guarda el juego en el equipo y baja solo lo que cambio |
| `tools/` | Pruebas y herramientas |

La mira sigue al mouse en toda la ventana. Nada del marcador `#H` debe frenarlo en compu: solo los botones reciben clics, y la lista `#HJ` solo en pantalla chica. `V.al`, que aleja la camara para mostrar todo el tiro en pantallas altas, no va con mouse, porque la camara y la mira se persiguen.

## Dos juegos, un motor

Este juego y su mellizo son dos webs con arte y nombre distintos, y la gente de las dos se encuentra en la misma busqueda. Para eso los dos simulan exactamente lo mismo.

| Que | Donde | Regla |
|---|---|---|
| Motor | `src/` menos `Piel.js`, `Pose.js` y `estilo.css`; `lib/`, `mapas/`, `sw.js`, `tools/*.mjs`, `tools/*.html`, `.github/`, `recursos/texturas`, `recursos/fondos`, `recursos/temas.json`, `recursos/nuevos.json` | Igual en los dos repos, byte por byte |
| Piel | `src/Piel.js`, `src/Pose.js`, `src/estilo.css`, `index.html`, `app.json`, `fuentes/`, el resto de `recursos/`, `tools/*.py` | De cada juego |

Para cambiar algo del motor:

1. Cambialo en un repo y probalo.
2. `node tools/motor.mjs ../otro_repo copia` lo pasa al otro. Sin `copia` solo compara, y falla si hay diferencias.
3. Subi los dos repos seguidos, con menos de 5 minutos entre uno y otro.

Al publicar, `node tools/motor.mjs web` compara contra el otro repo en GitHub (su numero esta en `PI.otro`), espera hasta 5 minutos y, si siguen distintos, no publica. Si un solo juego cambia reglas o mapas, su version cambia y las dos webs dejan de encontrarse.

- La sala publica se llama `JU` en `src/Partida.js`. Es la misma en los dos.
- La ropa viaja por numero: la prenda 5 de una web es la 5 de la otra, con otro dibujo. Las listas de `recursos/ropa.json` tienen el mismo largo en los dos juegos: si sumas una prenda en uno, suma su par en el otro.
- Los emotes viajan con el nombre del grupo (`g`) y, si es uno de los 16 de siempre, tambien con su numero (`x`), segun el orden de `EO_N` en `src/Emote.js`. Cada web muestra lo suyo: Pinguinos Pandilleros su video y CPW su dibujo. Si a una le falta ese grupo, sale el nombre en un globo de texto.
- El motor no nombra a ningun juego ni trae textos de armas: eso va en `Piel.js`.
- El otro juego tiene mapas que este no. Nunca salen en publica. En una sala privada salen solo si todos los tienen; si alguien sin ellos entra a mitad, se le explica y juega la proxima.
- `node tools/salas.mjs mixta` prueba todo esto con jugadores de las dos webs.

## Emotes con video

Regla de este juego: en el selector van los emojis y sobre el pinguino va SIEMPRE el video, nunca texto ni emoji.

Para sumar uno alcanza con subir el archivo a `emotes/`. Las letras son el boton y el numero es la variante: `risa4.mp4` se suma al boton Risa y `enojado29.mp4` crea el boton Enojado. No hay que tocar codigo.

- Al publicar, `tools/emotes.mjs` lee la carpeta y arma `emotes/emotes.json` (grupo y sus archivos) y `emotes/mini/` (la imagen de los botones de grupos nuevos, sacada de su primer video). Ninguno de los dos se guarda en el repo. Que entro, que no y por que queda en el resumen de la publicacion, en la parte Actions.
- Los nombres se emparejan: mayusculas, acentos, espacios, guiones y simbolos no cuentan. `Mono Enojado 2.MP4` y `mono_enojado-7.mp4` van al mismo boton. Los numeros del final se sacan aunque salteen, el numero es opcional y un nombre de puro numero, como `67.mp4`, es su propio boton. El grupo llega hasta 24 letras. Lo hace `EO_GR` en `src/Emote.js`.
- Quedan afuera: lo que no es mp4 ni webm, lo que pesa mas de 4 MB, lo que no se puede leer y los nombres sin letras ni numeros.
- Los 16 grupos de `EO_N` llevan en el boton el emoji de `em` en `src/Piel.js`, en el mismo orden. Un grupo nuevo no tiene emoji: su boton es una imagen del video con el nombre. Un grupo sin ningun video no tiene boton.
- Orden de los botones: primero los de `EO_N`, despues los demas por abecedario.
- Formato: MP4 con H.264 y AAC, cuadrado, de 2 a 4 segundos. Se corta a los 4,2 s y lo que no es cuadrado se recorta al medio. H.265 entra pero algunos navegadores no lo muestran. Para convertir: `ffmpeg -i original -t 4 -vf "crop='min(iw,ih)':'min(iw,ih)',scale=320:320,fps=24" -c:v libx264 -profile:v main -pix_fmt yuv420p -crf 26 -af loudnorm=I=-15:TP=-1.5 -c:a aac -ac 1 -b:a 72k -movflags +faststart emotes/risa4.mp4`
- Los de animales salen de `python3 tools/emotes.py carpeta_de_fotos carpeta_de_salida letra.ttf [cuales]` (numpy, scipy, opencv, Pillow, lameenc y ffmpeg): foto `risa2.jpg`, ojos que crecen, boca que se mueve, lagrimas y sonido con las funciones de `tools/sonidos.py`. Los recortes y tiempos estan en `C`.
- Solo videos propios o con licencia que permita repartirlos. Autor, licencia y enlace van en `emotes/LICENCIA.md`. El credito que se ve en el juego es `vi` en `src/Piel.js`.
- Si un boton tiene varios, sale uno al azar: quien lo manda sortea un numero que viaja con el emote (`n` en el mensaje `m`) y todos muestran el mismo si tienen los mismos archivos.
- Los videos se bajan solos y de a uno apenas abre el juego (`previa`): primero uno de cada grupo, despues el resto, hasta 15 MB en total, o 1,5 MB si el equipo pide ahorrar datos. Lo que alguien manda tiene prioridad.
- Si el video no llego, sobre el pinguino no se ve nada y aparece apenas llega. A los 1,5 segundos se usa otra variante del mismo grupo si ya esta bajada. Si un archivo falta o no se puede leer se prueba con las demas variantes, y si la red esta caida se insiste hasta 60 segundos. Si el navegador no deja reproducir (ahorro de energia en iPhone) se avanza cuadro por cuadro.
- Un emote nuevo del mismo jugador reemplaza al anterior. Cada pinguino puede tener el suyo a la vez, tambien con graficos livianos. Si la partida se vuelve a armar en el medio, el video sigue (`pm` en `src/Vista.js`). Silenciar a un jugador tambien calla los suyos.
- No se ve nada en dos casos: el grupo no existe en este equipo (el otro tiene una version mas nueva) o la pestana esta tapada. Las Mejores jugadas no guardan emotes.
- Lo que manda el otro juego llega con uno de los 16 grupos y aca sale su video. Alla, un grupo nuevo no muestra nada.
- El nombre de grupo que llega de otro jugador se revisa con `EO_VA`: solo letras sin acento, numeros y espacios sueltos, hasta 24.
- El video va siempre mudo y el sonido sale por `Sonido.suena`, porque los telefonos solo dejan sonar lo que pasa por ese canal.
- Para verlo en tu equipo, corre antes `node tools/emotes.mjs` (con ffmpeg instalado, para que los botones tengan imagen).

## Lo mas importante: que de igual en todos los equipos

`Mundo.js`, `Reglas.js` y `Mapas.js` corren en cada equipo y tienen que dar exactamente el mismo resultado. Ahi adentro:

- No usar `Math.random`, `Date`, `performance.now` ni nada del navegador. El azar sale de `this.RN()` en el mundo o de `MP_RN(semilla)` en los mapas.
- No usar `Math.sin`, `Math.cos`, `Math.atan2`, `Math.pow` ni `Math.hypot`: cambian entre navegadores. Estan `MU_SEN` y `MU_COS`, con angulos enteros en centesimas de grado, y `Math.sqrt`, que si es igual en todos.
- Recorrer listas siempre en el mismo orden.
- Todo dato que cambie durante la partida va dentro de `this.S`, porque eso es lo que se copia a quien entra tarde.
- Lo que solo se ve (`Vista.js`, `Fondo.js`, `Entra.js`) puede usar lo que quiera, pero nunca cambiar `this.S`.

Cada turno los equipos comparan una huella del mundo. Si uno da distinto, se corrige con la copia de la mayoria.

## Probar

Hace falta Node 22 o mas nuevo. No hay que instalar nada.

```
node tools/mapas.mjs            revisa todos los mapas de mapas/ y genera recursos/nuevos.json
node tools/mapas.mjs mi_mapa    revisa uno solo
node tools/prueba.mjs sigue     juega 4 partidas seguidas en practica, sala publica y privada
node tools/prueba.mjs 8 2600    juega con 8 en cada mapa, tres copias a la vez, y avisa si alguna da distinto
node tools/salas.mjs entra      entra gente a mitad de partida; tambien: final, trampa, cae, version, tiempos
node tools/salas.mjs mixta      jugadores de las dos webs en la misma sala
node tools/salas.mjs ruleta 14  sortea en 14 salas publicas y revisa que todos jueguen lo que mostro la ruleta
node tools/motor.mjs ../otro    compara el motor con el del otro juego
node tools/dentro.mjs 5000 1    busca pinguinos que queden dentro del terreno
node tools/nacer.mjs            reaparicion en mapas muy rotos
node tools/malos.mjs            datos malos de otros jugadores y archivos rotos
```

Si tocaste `Mundo.js`, `Reglas.js` o `Mapas.js`, corre como minimo `sigue` y `prueba.mjs 8 2600`: cada linea tiene que decir `igual`.

Para verlo, servi la carpeta con cualquier servidor estatico (`python3 -m http.server`) y abri:

- `index.html?mapa=mi_mapa` y Practicar: juega ese mapa contra bots. Tambien vale `?mapa=azar-abc-2`.
- `tools/galeria.html?m=mi_mapa`: una foto del mapa entero. Con `?todos` muestra todos, con `?azar=12` doce al azar, con `&cerca` de cerca y con `&roto` despues de varias explosiones.
- `tools/botones.html`: abre los menus a 5 tamanos y avisa si apretar un boton mueve el panel o saca barras; con `?oscuro` simula el modo oscuro. Dentro de un panel, `:active` no debe usar `transform`. La pagina declara `color-scheme: only light` para que Chrome no le cambie los colores.
- `tools/memes.html`: solo en Pinguinos Pandilleros. Pasa todos los videos de `emotes/` con 8 pinguinos, dice si alguno no se ve o no suena y cuanto pesa cada cuadro. Tambien prueba red lenta, archivo que falta, servidor caido y navegador que no deja reproducir.
- `tools/corona.html`: dibuja la corona con cada emote y con chat, y avisa si tapa algo. Al agregar algo sobre la cabeza, sumarlo a `Ave.tope`.
- `tools/mesa.html?n=2&local=1`: dos jugadores en la misma pantalla, sin internet.  Con `&otra=/CARPETA/` el segundo abre la web melliza, si esta en el mismo dominio. Con `&lento=8000` cada video de emote tarda ese tiempo en llegar.
- `tools/red.html`: dice si la red deja conectar equipos.

Si ya lo habias abierto, el juego guarda la version anterior: toca "Version nueva lista" en el menu.

## Publicar

Cada commit en `main` se publica solo con `.github/workflows/web.yml`: revisa los mapas, corre las pruebas `sigue`, `mixta`, `ruleta` y `malos`, compara el motor con el del otro juego, calcula la version y sube la pagina. Si algo falla no se publica y queda la version anterior.

La version de reglas sale de un hash de los archivos que lista `tools/lista.mjs`. Dos versiones distintas no se mezclan en la busqueda publica. Si agregas un archivo que afecta la simulacion, sumalo a esa lista. Un cambio de dibujo no separa salas.

## Crear un mapa nuevo

1. Crea `mapas/mi_mapa.json`. El nombre del archivo es el nombre interno: minuscula, numeros y `_`.
2. Escribi el mapa con las formas de abajo. `mapas/arco.json` es un buen ejemplo corto.
3. Corre `node tools/mapas.mjs mi_mapa`. Dice `bien` o que falta corregir.
4. Miralo en `tools/galeria.html?m=mi_mapa` y jugalo con `index.html?mapa=mi_mapa`.
   Tambien se puede dibujar en el juego: Crear mapa, y en el menu Bajar archivo. Ese archivo ya tiene este formato y va tal cual en `mapas/`.
5. Corre `node tools/mapas.mjs` sin nombre, para que entre en `recursos/nuevos.json`, y subi los dos archivos.

Coordenadas: `x` crece a la derecha, `y` crece hacia abajo. Un pinguino mide 44 de alto y salta unos 110.

```json
{"n": "Mi mapa", "t": "selva", "w": 1600, "h": 1000, "a": 870, "espejo": 1,
 "e": [
  {"suelo":[-30,700,200,680,420,760,500,930],"r":5},
  {"isla":[250,420,200,90]},
  {"puente":[430,500,800,500,16]},
  {"caja":[700,650,100,300],"x":"castillo","g":0}
 ],
 "o": [["caja_m","wood",350,392]]
}
```

| Campo | Que es |
|---|---|
| `n` | Titulo, sin acentos |
| `t` | Tema de `recursos/temas.json`: selva, playa, glaciar, volcan, luna, otono, castillo, ciudad, ruinas, canon, fabrica, marte, espacio |
| `w`, `h` | Ancho de 1000 a 2600 y alto de 700 a 1400 |
| `a` | Altura del agua, entre `h-220` y `h-90` |
| `espejo` | Con 1 repite todo del otro lado. Una forma con `"solo":1` no se repite |
| `e` | Formas del terreno, en orden: las ultimas se dibujan encima |
| `o` | Objetos sueltos: `[figura, material, x, y, angulo, irrompible]` |
| `fo` | Foto de fondo fija, una de las que tiene el tema. Sin esto la elige el nombre |
| `s` | Lugares para aparecer `[x,y]`. Mejor no ponerlo: se buscan solos 8 lugares planos y separados |

Formas:

| Forma | Valores |
|---|---|
| `p` | Poligono: `x,y,x,y,...`. Los huecos van aparte en `q`, una lista de poligonos en cualquier sentido, sin pisarse y sin salirse del borde |
| `suelo` | Linea de arriba de izquierda a derecha; se rellena hasta el fondo o hasta `hasta` |
| `techo` | Linea de abajo de un techo de cueva; se rellena hacia arriba |
| `caja` | `x, y, ancho, alto` |
| `isla` | `x, y, ancho, alto`: isla flotante con piso casi plano |
| `puente` | `x1, y1, x2, y2, grosor`: tabla fina. Cae si se rompe lo que la sostiene |
| `rampa` | `x1, y1, x2, y2`: triangulo |
| `circulo` | `x, y, radio` |
| `arco` | `x, y, radio, grosor`: medio aro hacia arriba |
| `escalera` | `x, y, escalones, ancho, alto` (alto negativo sube) |
| `roca` | `x, y, radio de ancho, radio de alto`: piedra irregular, para asteroides |
| `casa` | `x, y de la base, ancho, pisos`: edificio hueco |

Opciones de cada forma:

| Opcion | Que hace |
|---|---|
| `m` | Material fisico: `wood`, `ice` (resbala), `stone`, `desert` |
| `x` | Textura: un archivo de `recursos/texturas` sin `.webp`, o `wood`, `ice`, `stone`, `desert` |
| `g` | Borde de arriba: `pasto`, `nieve`, `arena`, `hojas`, `ceniza`, `asfalto`, `musgo`, o 0 para no poner |
| `r` | Irregularidad del borde, de 0 a 10 |
| `u` | Con 1 no se rompe |
| `f` | Con 1 es pared de fondo: se ve oscura y no choca |
| `c` | Color `[rojo, verde, azul]`: negativo oscurece, positivo aclara |

Figuras para `o`: `bola_c` (26), `bola_m` (52), `caja_c` (26), `caja_m` (52), `caja_g` (100), `cuna_c`, `cuna_m`, `bloque_m` (100x52), `bloque_g` (192x52), `tabla_c` (144x30), `tabla_m` (192x30), `tabla_g` (396x30). Materiales: `wood`, `ice`, `stone`, `metal`. La `x,y` es el centro: una `caja_m` sobre un piso en `y=420` va en `y=392`.

Consejos: que se pueda caminar o saltar entre las partes, que haya al menos 8 pisos planos de 60 de ancho, dejar 110 libres arriba de cada piso, y no poner bolas en pendientes.

## Agregar un tema

Se suma una entrada en `recursos/temas.json`:

- `m` material fisico, `x` tres texturas (principal, segunda, puentes), `g` borde, `hie` 1 si todo resbala, `gr` gravedad propia (1 es normal; en la Luna 0.5, Marte 0.7, espacio 0.45). Si la sala pide gravedad baja, vale la menor de las dos.
- `liq`: textura (`agua`, `lava`, `barro`, o `vacio` para el espacio: una bruma que tambien elimina), color y color del fondo.
- `cielo`: tres colores de arriba hacia abajo. `sol`: color o vacio. `estrellas`: 1 para cielo de noche.
- `fondo`: capas de lejos a cerca `[figura, color, velocidad, alto]`. Las figuras estan en `FIG` de `src/Fondo.js`.
- `fo`: fotos de fondo de `recursos/fondos`, sin `.webp`. Cada mapa usa una, siempre la misma, segun su nombre. Si no hay foto, o el jugador elige fondos dibujados, se usa `fondo`.
- `tx`: juegos de texturas. Cada uno cambia un nombre de `x` por otro archivo de `recursos/texturas`; con `g:` adelante cambia el borde. Solo cambia el dibujo, no la fisica.
- `clima`: `nieve`, `hojas`, `otono`, `brasas`, `polvo` o vacio. `amb`: sonido de fondo: `bosque`, `frio`, `roca` o `seco`.
- `part`: colores de los pedazos que saltan. `o`: materiales de los objetos en mapas al azar. `tipos`: formas de mapa al azar que usa (`TIPO` en `src/Mapas.js`). Sin `tipos` no sale en los mapas al azar.

Una textura nueva: imagen cuadrada que se repita sin cortes, 384x384, en `recursos/texturas/nombre.webp`, y su linea en `LICENCIA.md`.

## Fotos de fondo

`python3 tools/fondos.py carpeta` recorta las panoramicas de 360 grados y deja dos por foto en `recursos/fondos`: la completa de 3072x900 y la liviana `_b` de 1536x450. Para sumar una: bajar el JPG de un HDRI de Poly Haven (u otra fuente CC0) a la carpeta, agregar su linea en `L`, ponerla en `fo` del tema y anotar autor y enlace en `recursos/fondos/LICENCIA.md`. `m` la tine con tres colores, `k` cuanto, `b` brillo y `c` color; las que estan en `Q` salen mas borrosas, para que no se confundan con el terreno. Se bajan solo al jugar un mapa que las usa: `sw.js` no las trae de antemano.

`python3 -I tools/espacio.py carpeta [cuales]` hace los fondos de la Luna, Marte y el espacio. El suelo es un relieve calculado y trazado con luz y sombra reales, con texturas de Poly Haven; el cielo es la Via Lactea de un HDRI de Poly Haven, la Tierra es la Blue Marble de la NASA y las galaxias son el campo profundo del Hubble. La carpeta lleva los JPG con el nombre que usa cada `F(...)`. Los origenes estan en `recursos/fondos/LICENCIA.md`.

## Agua y calidad grafica

`src/Agua.js` dibuja agua, lava y brea con un programa de WebGL: olas, reflejo arriba, luz que se mueve y mas oscura en lo hondo. Si no hay WebGL, o en graficos livianos, queda el agua de imagen.

`Vista.baja` es la calidad liviana: foto chica, agua de imagen, menos particulas, sin suavizado y resolucion 1. Se elige sola con 4 GB de memoria o menos, con 2 nucleos o menos, o si el juego baja de 27 cuadros por segundo; en Opciones se puede fijar. `Vista.real` son las fotos o los fondos dibujados.

## Arte y sonidos

Todo sale de programas en `tools/*.py`, asi cualquier dibujo se cambia editando texto y se vuelve a generar. Hace falta `python3 -m pip install pillow numpy scipy cairosvg opencv-python-headless lameenc`.

| Programa | Que genera |
|---|---|
| `pinguino.py foto mascara recursos/` | `laminas/pj`: la foto CC0 cortada en cabeza, cuerpo, ala y patas, con su borde de papel |
| `ropa.py recursos/` | `laminas/ro` y `ropa.json`: las prendas, en SVG dentro del archivo |
| `armas.py recursos/` | `laminas/ar` y `iconos/`: armas, proyectiles e iconos |
| `efectos.py recursos/` | `laminas/fx`: explosiones, humo, fuego, particulas |
| `mundo.py recursos/` | `objetos/`, `suelo/`, `ui/caja` y `ui/mira` |
| `afiche.py recursos/` | Iconos de la app, `favicon.ico`, pared del menu, papel y cinta |
| `sonidos.py recursos/ [clave,clave]` | Todos los sonidos y las musicas, sintetizados. Sin claves los hace todos en unos 10 segundos |

- El estilo es collage callejero: recortes con borde de papel, trazo negro grueso, colores planos (`--ro`, `--am`, `--ce`, `--ve` en `src/estilo.css`), aerosol y cinta.
- `src/Pose.js` anima el pinguino como un titere: `POSE` da el angulo de cada parte segun la animacion y `PO_PIEZAS` las arma. Las animaciones son `quieto`, `camina`, `salta`, `cae`, `tira`, `duele`, `muere`, `nace`, `gana`, `pierde`, `saluda`.
- Al morir en tierra, `ROMPE` en `src/Pose.js` suelta ocho piezas (cuerpo, cabeza, alas, pies, gorro y jetpack) que vuelan y rebotan contra el suelo real por 2 segundos. Es solo dibujo: `Vista.choca` consulta el mundo sin cambiarlo, asi que no toca la simulacion ni la huella. Lo que recibe `PO_PIEZAS` cuando el jugador esta muerto es `o`, `t0`, `G` y `H`; CPW no los usa. Caer al agua o salir del mapa sigue con su propia animacion.
- Ropa: cuatro lugares, cabeza, cuerpo, pies y cara. El 0,0 es el punto de apoyo. Agrega siempre al final: la ropa de cada jugador es un numero de orden. Un nombre que empieza con `capa_` va detras del cuerpo.
- Musica: cada tema es una llamada a `TEMA` con acordes, bajo, bateria y melodia por grados de la escala. Las clasicas usan `CLA`: secciones con voces, acordes, acompanamiento y ritmo; sus notas estan en `tools/partituras.py`, compas por compas (nota, octava y duracion en semicorcheas), y falla con Error Compas si un compas no suma. Obra nueva: solo de dominio publico y anotada en `LICENCIAS.md`. Al sumar una, subir `musica=` al final de `sonidos.py`.
- En la partida suena una al azar y al terminar otra distinta. Solo se baja la que suena; las dos primeras quedan guardadas para jugar sin conexion.
- No sumar nada bajado de internet sin anotarlo en `LICENCIAS.md` con autor, enlace, licencia y fecha. Solo licencias que permitan vender, cambiar y repartir: CC0, CC BY, OFL, MIT, Apache.
- No usar nombres, dibujos, sonidos, mapas ni frases de otros juegos o marcas.

## Armas

Cada linea de `RG_ARMAS` en `src/Reglas.js` es un arma: `q` como la agarra (`al` arma larga, `ac` corta, `og` grande al hombro, `oc` chica en la mano, `pu` puno), `t` tipo (`p` con potencia, `a` directo, `o` elige lugar), `m` municion, `so` sonido y `e` lo que hace. Dentro de `e`: `P` proyectil, `R` rayo de ese alcance, `X` golpe, `c` cantidad, `d` pausa entre tiros, `f` apertura en grados, `v` velocidad minima y maxima.

`bum(dano, radio, empuje, crater minimo, crater maximo, opciones)` es una explosion. En un proyectil, `g` es cuanto pesa, `b` cuanto rebota, `k` como explota (`t` al tocar, `r` por tiempo, `b` cualquiera), `t` su duracion y `a` lo que pasa al explotar. Las claves que esten en `RG_ROTAS` salen en gris y no se pueden usar.

El nombre y la frase van en `armas` de `src/Piel.js`, el icono en `recursos/iconos/<clave>.webp` y el dibujo en la hoja `ar`: `m_<clave>` en la mano y `p_<clave>` volando. Con `li:1` es una ayuda (tipo `u`): se usa desde el panel, una por turno, y no gasta el tiro; `U` dice que cambia (`v` vida, `es` escudo, `fz` fuerza, `po` pogo) y lo aplica `USA` en `src/Mundo.js`.

Comportamientos de un proyectil, todos en `PROY`: `D` taladra, `H` persigue, `ca` se abre al caer, `pe` se pega, `mi` queda de trampa entre turnos (`r` distancia, `e` espera, `u` usos, `y` tambien salta con su dueno), `bu` va y vuelve, `ll` lleva al que dispara, `cada` golpea cada tantos cuadros. En un rayo: `pa` atraviesa, `rb` rebota, `sa` salta a otros rivales. En `e`: `re` empuja para atras al que dispara, `O` cae del cielo, `T` teletransporta. En una explosion: `am` no toca a su dueno, `st` deja un estado (`fu` fuego, `ac` acido, `ga` gas, `hi` hielo, `pe` pegote, `ma` mareo).

Agrega las armas siempre al final de `RG_ARMAS`: las salas y las jugadas guardadas usan el numero de orden. Que haga algo que ninguna otra hace; otra igual con otro dano no suma.

Sonido: `so` suena al disparar, y en `bum` al explotar. `du` lo corta a esos segundos, para que una rafaga suene lo que dura; `so` dentro de `e` suena en cada tiro. `RG_SON` junta los sonidos de un arma y se bajan al empezar la partida, asi ninguno sale tarde.

`le` en un rayo suma dano con la distancia, hasta ese tope.

Cada partida normal usa solo 14 armas, en `S.k`: las sortea `RG_MOCHILA` con la semilla, por grupos de `GRUPO`. El lanzacohetes y el guantazo estan siempre, con una de las enormes, una de moverse, cuatro directas, cuatro de tirar y dos ayudas. Un arma directa, enorme o de moverse nueva hay que sumarla a su grupo; las demas entran solas en el de tirar. Las cajas pueden dar cualquiera.

- `node tools/armas.mjs` revisa que todas tengan dibujo e icono.
- `node tools/dano.mjs todas 12` hace jugar a los bots con cada arma y mide el dano por tiro. `node tools/dano.mjs mina,kami 12` mide solo esas. Hoy el lanzacohetes da unos 20, las de 2 o 3 tiros entre 15 y 45, y las de uno solo hasta 70. Las de cerca y las ayudas dan poco porque los bots tiran de lejos.
- `tools/armas.html?w=mina,kami` muestra cada arma en cinco momentos.
- `tools/armas.py` tiene el dibujo de cada una.

## Objetos especiales

`RG_RARO` y `RG_FORMAS`, en `src/Reglas.js`, son los objetos que cambian el juego: `barril` explota, `bidon` deja fuego, `cofre` suelta una caja con un arma, `resorte` hace saltar y `venti` empuja hacia arriba a pinguinos y proyectiles. `v` es cuanto aguantan (0 no se rompe) y `e` lo que hacen al romperse, con el mismo formato que las armas. El dano cuenta para quien lo rompio.

- `SORTEA` reparte entre 2 y 9 por mapa con la semilla, en lugares planos. En los mapas propios (`mio-`) no reparte: ahi los pone quien arma el mapa.
- En `mapas/*.json` se ponen como cualquier objeto, con material `raro`: `["barril","raro",x,y]`.
- Para sumar uno: forma y reglas en `src/Reglas.js`, dibujo en `tools/mundo.py` y, si se mueve o empuja solo, su parte en `RAROS`, `SOPLA` o `CAMINA`.

## Puntos y final

- Eliminar da 1 punto y ademas los que tenia el eliminado, hasta `RG_ROBO`. El que cae queda en 0, tambien si se elimina solo; si nadie lo empujo, esos puntos se pierden. Eliminar a un companero de equipo no da nada. El dano no da puntos.
- `RG_ORD` ordena: primero puntos y despues dano. La corona la lleva el primero, si tiene al menos un punto.
- La fase `final` dura 20 segundos. Si hay empate en el primer puesto (`EMPATE`) va con `tu.em` en 1: es el desempate, las bajas cuentan y las armas gastan. Al terminar decide `GANA` y quedan 7 segundos mostrando al ganador. Sin empate el ganador sale enseguida y nada cuenta.
- Fuera del mapa: hacia arriba se vuelve a caer, y a `RG_FU` pixeles del costado se pierde (`fuera`).

## Opciones de sala

`cf` es la lista de opciones de la sala privada: turno, partida, gravedad, arma unica, agua que sube, mapas, equipos, modo y jetpack. Los valores validos los controla `RG_CF`; `RG_C0` es lo normal. La busqueda publica acepta solo lo que pasa `RG_PUB`: normal o un modificador. Para sumar una opcion: agregar el lugar en `RG_C0` y `RG_CF`, usarla en `Mundo.js` con `this.S.cf[n]` y mostrarla en `TIEMPOS` de `src/Entra.js`.

## Ruleta de la busqueda publica

- Sortea quien manda: el jefe de la sala en la cuenta (`jefe`) y quien simula en el final (`quien`), porque la proxima partida tambien pasa por la ruleta. `Partida.sortea` guarda `so`, que es `[mapa, cf]`, y viaja en el campo `z` del saludo. Si el que manda se va, el siguiente usa el mismo `so`.
- `RG_SALE(jugadores, ultimo)` elige el modo: mitad normal y mitad un modificador distinto del ultimo. Equipos sale solo con 4, 6 u 8. Si despues queda un numero impar, se vuelve a sortear solo el modo y la cuenta espera un poco.
- Los demas descartan un `z` o una partida publica que no pase `RG_PUB` y `MP_PU` (mapas que tienen las dos webs).
- La animacion entra en los 10 segundos de la cuenta: el mapa frena cuando faltan 5 y el modo cuando faltan 2,2. En el final usa los ultimos 5,5 segundos. Con `prefers-reduced-motion` no gira.
- El modo 8 es el jetpack: `RG_SALE` prende juntos `cf[7]` y `cf[8]`, y con 4, 6 u 8 jugadores la mitad de las veces tambien equipos.
- Para sumar un modo: agregarlo en `RG_MO` y `RG_SALE`, y su texto en `QUE` de `src/Entra.js`.

## Modo todos a la vez

Con `cf[7]` en 1 no hay turnos: la fase es `libre` y todos se mueven y disparan juntos hasta que se acaba el tiempo (`RG_LI`), y despues sigue la fase `final` de siempre. Lo maneja `LIBRE` en `src/Mundo.js`.

- El terreno del mapa no se rompe (`CRATER` lo saltea); los objetos y los muros de hielo si. Cada 5 segundos puede volver un objeto roto a su lugar.
- Cada arma tiene su espera (`RG_ES`): cuanta menos municion trae, mas tarda. Cada 20 segundos vuelve una municion de cada arma gastada.
- Al reaparecer hay 2,5 segundos de proteccion (`st.pr`), que se corta al disparar.
- Simula el primer jugador humano de la lista y los demas le mandan sus teclas y tiros. Si se va, sigue el siguiente en 2 a 5 segundos desde donde estaba.
- Cada 15 segundos sale el evento `hito` y todos comparan su huella.
- `ZONA` busca, una vez por mapa, el hueco mas grande donde entra un pinguino. En este modo nadie aparece ni cae una caja en un lugar cerrado, porque no se podria romper para salir.
- `Mundo.TL` dice si la fase deja jugar a todos (`libre` o `final`). Usalo en vez de mirar la fase.

`node tools/salas.mjs libre 8` juega una partida entera con 8, saca al que simula y revisa que todos terminen con el mismo resultado.

## Jetpack

`cf[8]` en 1 suma el jetpack, y solo vale con `cf[7]` en 1. Todo esta al final de `CAMINA` en `src/Mundo.js`.

- La misma tecla de saltar (4), mantenida, empuja hacia arriba. `j.je` es el combustible (`RG_JE` pasos, 3,5 segundos): en el piso carga rapido y en el aire lento. `j.vo` en 1 dice que esta empujando, para el dibujo y el sonido.
- Arriba de y -400 no empuja, y en este modo las caidas no lastiman. Congelado, dando vueltas o pegado no se vuela.
- `Bot.mando` envuelve a `piensa` y agrega la tecla 4: si el rival esta mas arriba, si esta lejos o si no hay piso abajo.
- El dibujo es `FN_JET` de `src/Fondo.js`, las llamas salen en `Vista.cuadro`, la barra naranja bajo la vida es del jugador propio y el ruido lo sintetiza `Sonido.chorro`.
- En telefono, deslizar hacia arriba el dedo que camina tambien vuela, asi queda libre la otra mano para apuntar. En el mando sirve el boton de saltar o la palanca izquierda hacia arriba.

`JET=1 node tools/salas.mjs libre 8` juega una partida entera con jetpack.

## Mapas propios

Los mapas hechos en el juego se guardan en el navegador (`localStorage`, clave `mm` con el prefijo de `PI.id`). Viajan a los demas dentro del nombre del mapa: `mio-` y despues el JSON. `MP_VALE` en `src/Mapas.js` revisa todo lo que llega de otro jugador y descarta lo que no reconoce; si sumas un campo al formato, controlalo ahi. En una sala privada se eligen con Mapas: Propios, y usa los de quien creo la sala.

## Mejores jugadas

`Partida.graba` guarda una foto de la partida al empezar cada turno y las jugadas que siguen. De cada partida queda el turno propio con mas dano, y `Entra.js` lo guarda comprimido en el navegador (`localStorage`, clave `mj` con el mismo prefijo), hasta 10. No es video: `Repite.js` vuelve a simular esas jugadas en otra copia de `Mundo`. El video se graba solo si el jugador lo pide.

Si cambia la fisica o un arma, una jugada vieja puede dar otra cosa. Por eso se guarda la huella final: al abrirla se simula entera y, si no coincide, avisa. Si ya no se puede leer, tambien avisa. `node tools/prueba.mjs sigue` controla que la repeticion de la misma huella.

No se exporta ni se abre como archivo: Bajar abre la repeticion, graba y baja el video. Al abrirla igual pasa por `RV_JUGADA`.

## Aviso de partida encontrada

`UI.halla` avisa cuando arranca la cuenta en la busqueda publica, una vez por partida y solo si la pagina no se esta viendo. La notificacion la muestra `sw.js`, y al tocarla enfoca la pestana del juego. Ese archivo comparte dominio con otros proyectos: filtra siempre por la ruta del juego.

Chrome frena los temporizadores de una pestana oculta hasta uno por minuto. Todo lo que tenga que seguir corriendo (sala, turnos, conexion) usa `PU_CADA` de `lib/Pulso.js`, que cuenta en un hilo aparte, y no `setInterval`. `tools/oculta.html` compara los dos con la pestana tapada varios minutos.

## Seguridad

No hay servidor: todo lo que llega por la red, de un archivo o de un enlace lo pudo escribir cualquiera. Reglas:

- Nada recibido se usa sin revisar. `src/Revisa.js` tiene las listas cerradas: `RV_FOTO` y `RV_MUNDO` para una partida entera, `RV_TRAMO` y `RV_EV` para las jugadas, `RV_JUGADA` para un archivo de jugadas, y `MP_VALE` para los mapas.
- `src/Guarda.js` vuelve a bajar los archivos y recarga, una sola vez, si el navegador mezclo versiones viejas y nuevas y el juego no arranca.
- Se acepta solo lo conocido: tipo, rango y largo de cada dato. Un campo que no esta en la lista se rechaza. Las armas y proyectiles se comparan con `RG_ARMAS` y se usa la copia propia.
- Si agregas un campo a `this.S`, sumalo en `RV_FOTO`. Si agregas un tipo de orden, sumalo en `RV_EV`. Si agregas un mensaje entre jugadores, revisalo en `Partida.dato`.
- Para buscar una clave que vino de afuera usa `Object.hasOwn`, no `objeto[clave]` solo.
- Lo que se descomprime tiene tope de tamano (`MU_ABRE`).
- El texto se muestra con `textContent` o como texto de PixiJS. Nunca `innerHTML`, `eval` ni `new Function`.
- Ningun codigo se baja de otro sitio. Las librerias van en `lib/`, menos la red (abajo).
- Red y voz: [P2P](https://github.com/weskerty/P2P), compartida por todos los juegos. `Partida.conecta` la importa de `../P2P/1/p2p.js` del mismo dominio, siempre la ultima, recien al entrar en linea: practicar anda sin ella. NO copiarla aca: un arreglo va en ese repo y le llega a todos. Para probar salas en tu equipo, clona P2P al lado de este repo y servi la carpeta de arriba; `?local=1` no la usa.
- `index.html` tiene una politica de contenido cerrada. Tiene que permitir los relays de `SL_PV` de P2P: `tools/malos.mjs` lo compara con la publicada. No agregues `unsafe-eval` ni `unsafe-inline`: PixiJS anda sin eso gracias a `lib/pixi-csp.mjs`, que sale del mismo paquete y version que `lib/pixi.mjs`.

`node tools/malos.mjs` prueba todo esto con partidas alteradas, mensajes basura y archivos rotos, y falla si algo entra o si una partida buena se rechaza. Con `todo` recorre todos los mapas. Corre en cada publicacion.
