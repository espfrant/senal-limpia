---
title: "DNS privado en 5 minutos: frena rastreadores desde la raíz"
summary: "Configura DNS cifrado (DoH/DoT) en tu móvil, navegador o router para bloquear telemetría y dominios maliciosos sin instalar VPN pesadas."
category: "Red y DNS"
level: "Básico"
readMinutes: 5
order: 1
---

Cada vez que abres una aplicación o visitas una página web, tu dispositivo pregunta a un servidor DNS cuál es la dirección IP correspondiente. Por defecto, esa consulta viaja **sin cifrar** a través de tu operadora, que puede registrar cada dominio que visitas, y responde sin filtrar miles de dominios dedicados exclusivamente a publicidad, telemetría de fabricantes y seguimiento entre aplicaciones.

Cambiar a un **DNS privado cifrado** es una de las mejoras con mejor retorno de privacidad respecto al tiempo invertido: toma cinco minutos y protege a todo el dispositivo sin afectar apenas la batería.

## Qué ganas al activarlo

- **Bloqueo silencioso de telemetría** en apps móviles que ni siquiera tienen bloqueador propio.
- **Cifrado de consultas** frente a redes Wi-Fi públicas de cafeterías, hoteles o aeropuertos.
- **Menor consumo de datos** al evitar que scripts de seguimiento lleguen a descargarse.

## Opciones recomendadas

1. **NextDNS (personalizable):** te permite elegir listas abiertas como *HaGeZi* u *OISD*, ver bloqueos o desactivar los logs por completo para privacidad estricta.
2. **Quad9 (`9.9.9.9`):** fundación suiza sin ánimo de lucro orientada a bloquear malware y phishing sin perfilado comercial.
3. **Mullvad DNS (`dns.mullvad.net`):** opción sin registros, sin cuenta y con variantes específicas para bloquear anuncios y rastreadores (`adblock.dns.mullvad.net`).

## Cómo activarlo paso a paso

### En Android (Android 9 o superior)

1. Abre **Ajustes -> Red e internet -> DNS privado**.
2. Selecciona **Nombre de host del proveedor de DNS privado**.
3. Introduce tu endpoint (por ejemplo `adblock.dns.mullvad.net` o el de tu perfil en NextDNS) y pulsa **Guardar**.

### En iOS / iPadOS

1. Descarga el perfil `.mobileconfig` oficial del proveedor (NextDNS o Mullvad) o usa su app nativa ligera.
2. Ve a **Ajustes -> General -> VPN y gestión de dispositivos** y activa el perfil instalado.

### En Firefox o LibreWolf

1. Entra en **Ajustes -> Privacidad y seguridad -> DNS sobre HTTPS**.
2. Elige **Protección aumentada** o **Protección máxima** con el proveedor cifrado que prefieras.

> Consejo de minimalismo: no necesitas cinco extensiones compitiendo entre sí. Un DNS cifrado limpio en el sistema + `uBlock Origin` en el navegador cubre más del 90 % del ruido cotidiano.
