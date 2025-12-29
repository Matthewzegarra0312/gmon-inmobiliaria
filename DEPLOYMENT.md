# 🚀 Guía Completa de Despliegue en Vercel

## Requisitos Previos
- Node.js 18+
- npm o yarn
- Cuenta en Vercel (vercel.com)
- Git (opcional pero recomendado)

## Paso 1: Preparar el Proyecto

```bash
cd c:\Users\matth\Downloads\gmon-inmobiliaria

# Instalar dependencias
npm install

# Verificar que todo funciona localmente
npm run dev
```

Abre http://localhost:3000 para ver el sitio localmente.

## Paso 2: Crear Repositorio Git (Recomendado)

```bash
# Inicializar repositorio
git init

# Agregar archivos
git add .

# Hacer commit
git commit -m "Initial commit: GMON Inmobiliaria website"

# Crear repositorio en GitHub y hacer push
git remote add origin https://github.com/tu-usuario/gmon-inmobiliaria.git
git branch -M main
git push -u origin main
```

## Paso 3: Desplegar en Vercel

### Opción A: Usando Vercel CLI (Recomendado)

```bash
# Instalar Vercel CLI globalmente
npm install -g vercel

# Deploy
vercel
```

Responde a las preguntas:
- "Which scope should contain your project?" → tu cuenta
- "Link to existing project?" → No
- "What's your project's name?" → gmon-inmobiliaria
- "In which directory is your code?" → ./ (actual)
- "Want to modify these settings?" → No

### Opción B: Desde GitHub (Alternativa)

1. Sube tu código a GitHub
2. Ve a https://vercel.com/new
3. Importa tu repositorio de GitHub
4. Vercel detectará automáticamente que es Next.js
5. Haz click en "Deploy"

## Paso 4: Configurar Dominio (Opcional)

En el dashboard de Vercel:
1. Ve a "Settings" → "Domains"
2. Agrega tu dominio personalizado
3. Sigue las instrucciones para actualizar los DNS

## Variables de Entorno (Si necesitas)

En Vercel:
1. Ve a "Settings" → "Environment Variables"
2. Agrega tus variables
3. El despliegue se actualizará automáticamente

## Comandos Útiles

```bash
# Deploy nuevamente después de cambios
vercel --prod

# Ver logs
vercel logs

# Preview de cambios antes de producción
vercel --prod --prebuilt
```

## Verificación Final

✅ El sitio está desplegado cuando:
- Vercel muestra "Ready" en el dashboard
- Tu dominio (vercel.app o personalizado) muestra el sitio
- Todos los elementos se cargan correctamente
- El diseño es responsive en móvil

## Soporte

- Documentación de Vercel: https://vercel.com/docs
- Documentación de Next.js: https://nextjs.org/docs
- Issues: Contacta a soporte de Vercel
