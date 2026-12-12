CHAVEZ AI — PROYECTO WEB
========================

Qué incluye
- Página web con estilo cyber/hacker.
- Chat conectado a OpenAI mediante la API de Responses.
- La clave de API se guarda SOLO en el servidor (OPENAI_API_KEY), nunca en el HTML.
- La interfaz funciona en móviles y computadoras.

IMPORTANTE
- Este proyecto no está publicado todavía. El ZIP contiene los archivos para desplegarlo.
- La API puede generar cargos según el uso y el modelo. Revisa precios y límites antes de activarla.
- Como eres menor de edad, pide a tu madre, padre o tutor que te ayude con las cuentas, la clave API, pagos y publicación.
- Nunca compartas la clave API ni la pegues en el chat o en el archivo HTML.

PUBLICAR EN INTERNET (para abrirlo en Chrome/Google)
1. Un adulto debe crear/usar las cuentas necesarias de GitHub, Vercel y OpenAI, respetando sus edades y condiciones.
2. Subir el contenido de esta carpeta a un repositorio privado de GitHub.
3. En Vercel, importar ese repositorio y desplegarlo. Vercel detecta las funciones de /api.
4. En Vercel > Project > Settings > Environment Variables, añadir:
   Nombre: OPENAI_API_KEY
   Valor: (la clave API creada por el adulto en OpenAI)
   Guardar y volver a desplegar.
5. Abrir la URL HTTPS que Vercel asigne, por ejemplo tu-proyecto.vercel.app, en Chrome.
6. No compartas la URL si quieres mantener la página poco visible; una URL pública puede abrirse por cualquiera que la conozca.

PRUEBA LOCAL
- Instalar Node.js y Vercel CLI.
- Desde esta carpeta ejecutar: npm install -g vercel
- Ejecutar: vercel dev
- Añadir OPENAI_API_KEY al entorno local de forma segura antes de probar.

La clave debe permanecer como variable de entorno del servidor. Nunca uses NEXT_PUBLIC_ ni la pongas en public/.
