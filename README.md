# portfolio-v1

Portafolio y blog de Irving Robles. Hecho con [Astro](https://astro.build), editable con [Pages CMS](https://app.pagescms.org).

## ¿Dónde está cada cosa?

| Quiero cambiar…            | Archivo                                   |
|----------------------------|-------------------------------------------|
| Mi frase, bio y links      | `src/data/perfil.json`                    |
| Un post del blog           | `src/content/blog/*.md`                   |
| Un proyecto                | `src/content/proyectos/*.md`              |
| Colores y tipografía       | `src/styles/global.css` (variables arriba)|
| La página de inicio        | `src/pages/index.astro`                   |
| Imágenes                   | `public/images/`                          |

## Editar sin código

1. Entra a https://app.pagescms.org con tu cuenta de GitHub.
2. Abre este repo.
3. Edita posts, proyectos o tu perfil y guarda. El cambio queda como commit.

## Correrlo en tu compu (opcional)

```bash
npm install
npm run dev     # abre http://localhost:4321
```
