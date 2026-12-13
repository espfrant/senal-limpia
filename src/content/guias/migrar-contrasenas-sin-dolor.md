---
title: "Migrar tus contraseñas sin dolor (y salir del navegador)"
summary: "Por qué guardar claves en Chrome o repetir variaciones de la misma contraseña es el mayor riesgo cotidiano y cómo pasar a una bóveda segura en una tarde."
category: "Contraseñas"
level: "Básico"
readMinutes: 7
order: 2
---

La mayoría de robos de cuentas no ocurren por ataques sofisticados contra ti, sino por **reutilización de contraseñas**: una tienda antigua sufre una filtración, los atacantes prueban ese mismo correo y clave en bancos, redes o tu correo principal, y entran en segundos.

Guardar contraseñas dentro del navegador tampoco es ideal si compartes equipo o usas distintos navegadores y móviles. La solución definitiva es un **gestor dedicado de conocimiento cero**.

## Paso 1: elige una bóveda acorde a tu nivel

- **Bitwarden:** la opción más cómoda si necesitas sincronización automática entre móvil y ordenador con código auditable.
- **KeePassXC:** perfecto si prefieres que tu base de datos `.kdbx` viva 100 % en local (sincronizable por ejemplo con Syncthing).

## Paso 2: diseña una frase maestra memorable

No uses una palabra compleja imposible de teclear en el móvil; usa una **frase de 5 palabras aleatorias** (estilo *Diceware*), fácil de escribir y prácticamente imposible de adivinar:

```text
ejemplo-estructura: cafe-montana-linterna-martes-brujula
```

Anótala en papel en un lugar seguro físico durante la primera semana mientras la memorizas. **Nunca** la guardes en notas sin cifrar en la nube.

## Paso 3: migración gradual (la regla de los 3 niveles)

No intentes cambiar 150 contraseñas el primer día o abandonarás el proceso. Hazlo por capas:

1. **Hoy (15 minutos):** cambia y guarda en el gestor tu **correo principal**, tu **banco** y tu **cuenta del teléfono**. Activa 2FA con app TOTP (nunca SMS si hay alternativa).
2. **Esta semana:** cada vez que inicies sesión en cualquier web cotidiana, aprovecha para generar una clave aleatoria nueva de 20 caracteres y guardarla en la bóveda.
3. **Fin de semana:** exporta e importa el resto desde tu navegador antiguo y, una vez verificado, **borra las contraseñas guardadas del navegador** y desactiva su autocompletado integrado.
