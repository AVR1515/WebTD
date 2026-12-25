# Análisis del árbol de evolución (v51)

Criterio: el «poder» de una nave es su mecánica distintiva (cómo ataca), más su habilidad activa (heredada de la rama).
Si varias naves comparten el mismo poder (solo cambian cifras o el número de cañones), se deja **una**.
Pasamos de 55 clases a 18 (Básico + 17).

## Se quedan (17 + Básico)
| Nave | Nivel | Poder único |
|---|---|---|
| Básico | – | Disparo simple |
| Dúo | 4 | Doble cañón · Embestida |
| Francotirador | 4 | Disparo rápido y certero · Concentración |
| Ráfaga | 4 | Abanico corto · Pulso |
| Bastión | 4 | Casco blindado · Baluarte |
| Colmena | 4 | Enjambre de drones · Frenesí |
| Arsenal | 4 | Misiles teledirigidos · Descarga |
| Octeto | 9 | Fuego en todas direcciones (anillo de 8) |
| Fulgor | 9 | Rayos encadenados + descargas eléctricas |
| Railgun | 9 | Bala perforante que atraviesa varios enemigos |
| Espejo | 9 | Balas que rebotan y ganan daño |
| Tempestad | 9 | Escopeta: abanico de 9 balas |
| Titán | 9 | Proyectil enorme y lento (gran daño) |
| Horizonte | 9 | Singularidad gravitatoria que implosiona |
| Artillera | 9 | Torretas automáticas de largo alcance |
| Rapaces | 9 | Drones kamikaze que se lanzan en picado |
| Halo | 9 | Drones guardianes que orbitan y bloquean |
| Cascada | 9 | Misiles que se dividen en submisiones |

## Se eliminan (37) y por qué
| Nave eliminada | Poder igual o muy parecido a… |
|---|---|
| Cuádruple, Cruz Veloz | Octeto (anillo de cañones; solo cambia 4 vs 8) |
| Gemelos Pesados, Trío Pesado | Dúo / Ráfaga (más cañones, mismo disparo recto) |
| Lanceros, Rail Doble, Asesino, Fantasma, Cazador | Francotirador / Railgun (disparo rápido perforante) |
| Arco Voltaico, Nexo, Tesla | Fulgor (rayos encadenados; Nexo solo añade ralentizar) |
| Prisma, Facetas | Espejo (rebotes) |
| Tormenta, Granizo | Tempestad (abanico de balas) |
| Mortero, Racimo, Asedio, Demoledor | Titán (proyectil grande y lento) |
| Fortaleza, Ciudadela, Baluarte, Muralla | Bastión (más vida y lentitud; sin mecánica nueva) |
| Torreta, Fortín | Artillera (torretas automáticas) |
| Gravitón, Remolino | Horizonte (pozo gravitatorio) |
| Nube, Plaga | Colmena (enjambre de drones pequeños) |
| Centinela, Égida | Halo (drones guardianes orbitando) |
| Salva, Perseguidor, Aguacero, Leviatán, Aguja | Arsenal / Cascada (misiles teledirigidos; solo cambia cantidad, tamaño o velocidad) |

## Efectos secundarios
- El árbol queda con 2 evoluciones (niveles 4 y 9); ya no hay nivel 15.
- «Forma final» ahora se consigue al llegar a nivel 9.
- Habilidades activas: siguen siendo 6 (una por rama), repetidas en las naves de la misma rama.
- Los multiplicadores de equilibrio antiguos (v35) de las naves que quedan no se han vuelto a medir.

## Para decidir después
¿Añadir poderes nuevos y distintos (p. ej. campo de minas, rayo continuo, teletransporte, curación a aliados, clon) o dejarlo así?

## v52: poderes nuevos (6 naves, 6 mecánicas que no existían)
| Nave | Evoluciona de | Poder |
|---|---|---|
| Vampiro | Dúo | Sus balas le devuelven vida (45 % del daño causado) |
| Búmeran | Dúo | Proyectil perforante que vuela, da la vuelta y regresa a la nave |
| Sombra | Francotirador | Sigilo: se vuelve casi invisible tras 1,3 s sin disparar; la IA no la ve a más de 190 px; el primer disparo desde el sigilo hace ×2,4 de daño |
| Inferno | Bastión | Lanzallamas de corto alcance que incendia (daño continuo durante 2 s) |
| Minador | Bastión | Siembra minas (máx. 6) que explotan al acercarse un enemigo |
| Láser | Arsenal | Rayo continuo instantáneo que atraviesa todo lo que hay en su línea |

Total: 23 clases (Básico + 22). Usan cascos ya existentes (aún sin diseño propio). Sin reequilibrar contra las demás.

## v53: cascos y equilibrio
- Los 6 poderes nuevos tienen casco propio (alas de murciélago con colmillos, búmeran, delta furtivo, tanques de combustible con tobera, mina con púas, emisor con lente).
- **Error encontrado:** los multiplicadores de equilibrio de la v35 (`BAL`) se aplicaban antes de definir las clases, así que nunca tuvieron efecto. Ahora se aplican al final de las definiciones.
- Medido en duelos 1v1 entre las 17 clases finales (IA Veterano, nivel 20): la dispersión de victorias pasó de σ=22 puntos (rango 3–81 %) a σ=8 (rango 38–66 %). Con pocos duelos por pareja hay ruido de ±9 puntos, así que el resultado es aproximado.
- La IA ahora puede tener una distancia preferida por clase (`pref`): Inferno, Minador y Láser la usan; las naves de corto alcance no esquivan balas para poder acercarse.
- El panel del laboratorio muestra una descripción de cada poder.

## v54: naves bloqueadas
- Solo `Básico` está desbloqueada al inicio. Al derrotar a un rival que vuela una nave, esa nave se desbloquea (guardado en `ns_ships`).
- En el lobby aparece la nave elegida (flechas ◀ ▶ o pestaña NAVES); la partida empieza con ella.
- La evolución solo ofrece naves desbloqueadas. Laboratorio, tutorial y online las tienen todas abiertas.
- Cada nave tiene su color; balas, drones, rayos y anillos de habilidad usan el color de la nave (la pintura "Color de la nave" es la predeterminada; otras pinturas del hangar lo sustituyen).

## v57: 4 poderes nuevos (ahora 27 clases)
| Nave | Rama | Poder |
|---|---|---|
| Glacial | Ráfaga | Ralentiza; al 4.º impacto seguido congela 70 fotogramas |
| Espinas | Bastión | Devuelve el 50 % del daño de bala que recibe |
| Marcador | Francotirador | Marca 5 s: el rival recibe +35 % de daño de balas |
| Impacto | Colmena | Proyectil pesado que empuja al rival |
Reequilibrio con duelos 1v1 (σ ≈ 11 puntos, 20–61 %); medición ruidosa.
