---
title: "Navegador limpio: menos extensiones, mejor aislamiento"
summary: "Cómo configurar LibreWolf o Firefox en cinco ajustes clave para bloquear rastreo cruzado y reducir el consumo de memoria."
category: "Navegación"
level: "Intermedio"
readMinutes: 8
order: 5
---

Instalar doce extensiones de privacidad suele ser contraproducente: añade código con permisos amplios, hace tu huella de navegador más única y consume más recursos. Un navegador bien configurado necesita **muy pocas piezas** trabajando juntas.

## La base recomendada

- **Opción directa:** **LibreWolf** en escritorio (ya trae configuración endurecida y `uBlock Origin` sin telemetría comercial).
- **Opción equilibrada:** **Firefox** estándar con ajustes de privacidad reforzada y **Multi-Account Containers** si usas cuentas laborales y personales en el mismo equipo.

## Cinco ajustes esenciales

1. **Protección contra rastreo estricta:** aísla las cookies por sitio (*Total Cookie Protection*) para que una tienda no lea la cookie de otra web.
2. **Solo HTTPS:** activa el modo *Solo HTTPS en todas las ventanas* para evitar conexiones heredadas sin cifrar.
3. **Motor de búsqueda sin perfilado:** cambia el buscador por defecto a DuckDuckGo, Startpage o Kagi.
4. **Cero sugerencias patrocinadas:** en la página de nueva pestaña, apaga accesos directos promocionados y noticias automáticas; una pestaña nueva en blanco carga más rápido y no te distrae.
5. **Solo `uBlock Origin` como bloqueador:** desinstala bloqueadores redundantes o extensiones "de cupones" que suelen vender historial de navegación.

## Aislamiento con Contenedores (opcional pero potente)

Si necesitas entrar puntualmente en un servicio invasivo (redes sociales o plataformas de compra), mételo dentro de un **Contenedor** dedicado en Firefox. Aunque tenga cookies activas dentro de esa pestaña, el resto de tu navegación queda aislado en otra caja estanca.
