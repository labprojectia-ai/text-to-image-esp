# Generador de Imágenes IA

Una aplicación web moderna para generar imágenes usando inteligencia artificial con Stable Diffusion a través de la API de Replicate.

## 🚀 Características

- **Generación de Imágenes**: Crea imágenes únicas usando prompts de texto
- **Opciones Avanzadas**: Controla parámetros como dimensiones, pasos de inferencia, escala de guía y algoritmos de muestreo
- **Galería de Imágenes**: Visualiza y gestiona todas las imágenes generadas
- **Descarga de Imágenes**: Descarga las imágenes en diferentes resoluciones
- **Almacenamiento Local**: Las imágenes se guardan automáticamente en el navegador
- **Interfaz Responsiva**: Funciona perfectamente en desktop, tablet y móvil
- **Manejo de Errores**: Mensajes de error claros y manejo robusto de fallos

## 🛠️ Tecnologías Utilizadas

- **Next.js 14** con App Router
- **TypeScript** para tipado estático
- **Tailwind CSS** para estilos
- **Replicate API** para generación de imágenes
- **Stable Diffusion** como modelo de IA

## 📋 Requisitos Previos

- Node.js 18+ 
- npm o yarn
- Cuenta en [Replicate](https://replicate.com) con API token

## ⚙️ Instalación

1. **Clona el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd text-to-image-esp
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   ```

3. **Configura las variables de entorno**
   
   Crea un archivo `.env.local` en la raíz del proyecto:
   ```env
   REPLICATE_API_TOKEN=tu_token_de_replicate_aqui
   ```

   Para obtener tu token de Replicate:
   - Ve a [replicate.com](https://replicate.com)
   - Crea una cuenta o inicia sesión
   - Ve a tu perfil y copia tu API token
   - Pégalo en el archivo `.env.local`

4. **Ejecuta la aplicación**
   ```bash
   npm run dev
   ```

5. **Abre tu navegador**
   
   Ve a [http://localhost:3000](http://localhost:3000)

## 🎨 Cómo Usar

### Generar una Imagen

1. **Escribe un prompt**: Describe detalladamente la imagen que quieres crear
2. **Ajusta las opciones**: Selecciona dimensiones y otros parámetros
3. **Opciones avanzadas**: Configura pasos de inferencia, escala de guía y algoritmo
4. **Genera**: Haz clic en "Generar Imagen" y espera el resultado

### Gestionar la Galería

1. **Ver imágenes**: Navega a la pestaña "Galería"
2. **Ver detalles**: Haz clic en cualquier imagen para ver información completa
3. **Descargar**: Usa el botón de descarga para guardar la imagen
4. **Eliminar**: Borra imágenes que ya no necesites

## 🔧 Configuración Avanzada

### Parámetros de Generación

- **Dimensiones**: 512x512 (rápido), 768x768 (balanceado), 1024x1024 (alta calidad)
- **Pasos de Inferencia**: 20-100 (más pasos = más detalle, más tiempo)
- **Escala de Guía**: 1-20 (valores altos = más fiel al prompt)
- **Algoritmos**: DPMSolverMultistep (recomendado), K_EULER, K_EULER_ANCESTRAL, PNDM

### Prompts Efectivos

Para mejores resultados, usa prompts descriptivos:
- ✅ "Un gato espacial con aurora boreal de fondo, arte digital, alta calidad"
- ❌ "gato"

Incluye detalles sobre:
- Estilo artístico
- Iluminación
- Colores
- Composición
- Calidad

## 🚨 Solución de Problemas

### Error: "Token de API no configurado"
- Verifica que el archivo `.env.local` existe
- Asegúrate de que `REPLICATE_API_TOKEN` esté configurado correctamente
- Reinicia el servidor de desarrollo

### Error: "Límite de solicitudes excedido"
- Espera unos minutos antes de intentar de nuevo
- Considera actualizar tu plan de Replicate si necesitas más solicitudes

### Error: "No se pudo generar la imagen"
- Intenta con un prompt diferente
- Verifica que el prompt no sea demasiado largo
- Asegúrate de tener conexión a internet

## 📱 Responsive Design

La aplicación está optimizada para:
- **Desktop**: Experiencia completa con todas las funciones
- **Tablet**: Interfaz adaptada con navegación táctil
- **Móvil**: Diseño compacto y fácil de usar

## 🔒 Privacidad y Datos

- Las imágenes se almacenan localmente en tu navegador
- No se envían datos personales a servidores externos
- Los prompts se procesan a través de la API de Replicate
- Puedes eliminar todas las imágenes usando la función de limpiar datos

## 🚀 Despliegue

### Vercel (Recomendado)

1. Conecta tu repositorio a Vercel
2. Configura la variable de entorno `REPLICATE_API_TOKEN`
3. Despliega automáticamente

### Otras Plataformas

La aplicación es compatible con cualquier plataforma que soporte Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 🙏 Agradecimientos

- [Replicate](https://replicate.com) por la API de generación de imágenes
- [Stability AI](https://stability.ai) por el modelo Stable Diffusion
- [Next.js](https://nextjs.org) por el framework
- [Tailwind CSS](https://tailwindcss.com) por los estilos

---

¡Disfruta creando imágenes increíbles con IA! 🎨✨