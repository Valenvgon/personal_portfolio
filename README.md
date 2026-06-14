# Personal Portfolio

Portfolio personal de Valentin Vercher Gonzalez, Cloud Engineer & Cloud Architect.

La web esta pensada para publicarse gratis en GitHub Pages y adjuntarse en CV, LinkedIn o candidaturas.

## Features

- Landing estatica de una sola pagina.
- Idiomas disponibles: ingles, espanol y aleman.
- Modo claro y modo oscuro con persistencia en `localStorage`.
- Selector de tema que respeta la preferencia inicial del sistema.
- Diseno responsive para desktop, tablet y mobile.
- Contenido orientado a Cloud Engineering, Cloud Architecture, IaC, CI/CD, Azure, Google Cloud, APIs y plataformas de datos.
- Deploy automatico con GitHub Pages y GitHub Actions.

## Stack

- HTML estatico.
- CSS con tokens de tema light/dark.
- JavaScript ligero para i18n y cambio de tema.
- GitHub Pages con GitHub Actions.

## Estructura

- `index.html`: landing principal.
- `styles.css`: diseno responsive, tokens visuales y temas light/dark.
- `script.js`: contenido dinamico, idiomas EN/ES/DE y selector de tema.
- `assets/profile.jpg`: foto de perfil optimizada para la web.
- `.github/workflows/pages.yml`: workflow de despliegue.

## Documentacion local

Los documentos de briefing y sistema visual se mantienen en local y no se suben al repo publico:

- `docs/`
- `DESIGN.md`

## Desarrollo local

Puedes abrir `index.html` directamente o levantar un servidor local:

```bash
python3 -m http.server 8000
```

Y visitar:

```text
http://localhost:8000
```

## Deploy

El workflow `.github/workflows/pages.yml` publica automaticamente en GitHub Pages cuando se hace push a `main`.

En GitHub, configura:

- `Settings > Pages > Source`: `GitHub Actions`

URL esperada:

```text
https://valenvgon.github.io/personal_portfolio/
```
