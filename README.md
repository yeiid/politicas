# EcoRaices - Política de Privacidad

Sitio web de políticas de privacidad para la aplicación móvil EcoRaices, construido con [Astro](https://astro.build).

## 🚀 Estructura del Proyecto

```
/
├── public/
│   └── favicon.svg
├── src/
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── index.astro          # Política de Privacidad
│   │   ├── terminos.astro       # Términos de Servicio
│   │   └── contacto.astro       # Contacto
│   └── styles/
│       └── global.css
└── package.json
```

## 🧞 Comandos

Todos los comandos se ejecutan desde la raíz del proyecto, desde una terminal:

| Comando                   | Acción                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Instala las dependencias                         |
| `npm run dev`             | Inicia el servidor de desarrollo local en `localhost:4321`      |
| `npm run build`           | Construye el sitio de producción en `./dist/`          |
| `npm run preview`         | Vista previa de la construcción localmente, antes de desplegar     |

## 📝 Personalización

Para personalizar el contenido de las políticas:

1. **Política de Privacidad**: Edita `src/pages/index.astro`
2. **Términos de Servicio**: Edita `src/pages/terminos.astro`
3. **Información de Contacto**: Edita `src/pages/contacto.astro`
4. **Estilos**: Modifica `src/styles/global.css`

## 🌐 Despliegue en Vercel

### Opción 1: Despliegue desde GitHub

1. Sube este proyecto a un repositorio de GitHub
2. Importa el repositorio en [Vercel](https://vercel.com)
3. Vercel detectará automáticamente que es un proyecto Astro
4. Haz clic en "Deploy"

### Opción 2: Despliegue con Vercel CLI

```bash
# Instala Vercel CLI
npm i -g vercel

# Despliega
vercel
```

## 📧 Contacto

Para preguntas sobre privacidad: privacidad@ecoraices.com

## 📄 Licencia

Este sitio cumple con los requisitos de Google Play Store para políticas de privacidad de aplicaciones móviles.
