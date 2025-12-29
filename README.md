# GMON - Grupo Mondragón Inmobiliaria

Réplica responsive del sitio web de Grupo Mondragón Inmobiliaria, desarrollada con Next.js, React y Tailwind CSS.

## 🚀 Características

- ✅ Diseño completamente responsive
- ✅ Componentes React modernos
- ✅ Tailwind CSS para estilos
- ✅ TypeScript para mayor seguridad de tipos
- ✅ Optimizado para Vercel deployment
- ✅ SEO friendly
- ✅ Menú móvil responsive

## 📱 Secciones

- **Header**: Navegación sticky con menú responsive
- **Hero**: Sección principal con llamada a la acción
- **Properties**: Catálogo de últimas propiedades
- **Services**: Servicios de compra, venta y alquiler
- **Solutions**: Soluciones inmobiliarias especializadas
- **Contact**: Formulario de contacto
- **Footer**: Información de contacto y enlaces

## 🛠️ Instalación Local

```bash
# Clonar el proyecto
cd gmon-inmobiliaria

# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo
npm run dev
```

El sitio estará disponible en `http://localhost:3000`

## 📦 Build para Producción

```bash
npm run build
npm start
```

## 🚀 Deployer en Vercel

### Opción 1: Usando Vercel CLI

```bash
# Instalar Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Opción 2: Conectar con GitHub

1. Sube el proyecto a GitHub
2. Accede a [vercel.com](https://vercel.com)
3. Conecta tu repositorio de GitHub
4. Vercel automáticamente detectará que es un proyecto Next.js
5. Haz click en "Deploy"

## 📋 Variables de Entorno

Crea un archivo `.env.local` si necesitas variables de entorno:

```
NEXT_PUBLIC_API_URL=https://tu-api.com
```

## 🎨 Personalización

- Colores: Edita `tailwind.config.ts`
- Componentes: Modifica archivos en `components/`
- Contenido: Actualiza datos en cada componente
- Imágenes: Reemplaza URLs de placeholder con tus imágenes

## 📞 Información de Contacto

- **Teléfono**: +51 997 515 484
- **Email**: grup_mon@outlook.com.pe

## 📄 Licencia

© 2025 Grupo Mondragón Inmobiliaria. Todos los derechos reservados.
