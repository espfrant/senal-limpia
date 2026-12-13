---
title: "Sincronización privada sin nube con Syncthing"
summary: "Mantén documentos, notas en Obsidian y bóvedas KeePassXC sincronizadas directamente entre tu ordenador y móvil sin terceros."
category: "Notas y Foco"
level: "Intermedio"
readMinutes: 9
order: 7
---

Dependemos tanto de las nubes comerciales que olvidamos que nuestros dispositivos pueden hablar **directamente entre sí** mediante conexiones cifradas punto a punto, sin pagar cuotas mensuales ni subir copias sin cifrar a servidores ajenos.

**Syncthing** es software libre maduro, multiplataforma y sorprendentemente estable para mantener carpetas idénticas entre equipos.

## Casos de uso ideales

- Sincronizar tu bóveda de notas en **Obsidian** (archivos Markdown locales) entre portátil y móvil.
- Replicar tu archivo cifrado de **KeePassXC** sin pasar por Google Drive ni Dropbox.
- Descargar fotos de una carpeta del teléfono al ordenador automáticamente al llegar a casa.

## Puesta en marcha básica

1. Instala **Syncthing** en tu ordenador y en tu móvil (disponible en F-Droid o Play Store).
2. Abre la interfaz local del ordenador (`http://127.0.0.1:8384`).
3. En **Añadir dispositivo remoto**, escanea el código QR de tu otro equipo y acepta la vinculación en ambos lados.
4. Selecciona la carpeta local que quieres compartir (por ejemplo `~/Notas`), marca el dispositivo destino y deja que realice el primer intercambio cifrado.

## Buenas prácticas para evitar conflictos

- Activa el **versionado de archivos** (*Simple File Versioning*, 5 copias) en la carpeta compartida: así, si editas una nota sin conexión en dos sitios a la vez, nunca pierdes cambios.
- En el móvil, marca la opción de sincronizar solo por **Wi-Fi** si vas a mover carpetas grandes o fotografías.
