# MEMORIA DEL PROYECTO — MasterEnglish

> Documento vivo de referencia para no perder contexto entre sesiones: qué es el proyecto, su identidad visual, qué ya se construyó, qué herramientas usamos y qué queda pendiente hasta la publicación definitiva.

---

## 1. Identidad del Proyecto y Datos Reales

- **Nombre visible en la web:** `masterEnglish` (**MasterEnglish**)
- **Cuenta / referencia interna:** `masterenglish530`
- **Profesora:** Licenciada en Inglés **Natalia I. López Nieva**
- **Trayectoria:** 20 años de experiencia enseñando inglés
- **Propuesta / Gancho principal:** *"Domina el idioma más hablado del mundo"*
- **Canales de contacto y reservas:**
  - **Calendly:** `https://calendly.com/masterenglish530`
  - **WhatsApp:** `387-5648591` (`https://wa.me/5493875648591`)
  - **Correo:** `masterenglish530@gmail.com` (el botón abre Gmail directo para redactar a ese destinatario)
  - **Instagram:** `@masterenglish530` (`https://instagram.com/masterenglish530`)
- **Oferta académica y metodología:**
  - Cursos: Inglés para adultos desde 0, Teens & Jóvenes, Inglés con fines específicos (ESP / Empresas), Preparación para exámenes internacionales (Cambridge, IELTS, TOEFL) y Español para extranjeros anglosajones.
  - Modalidad: Virtual o presencial · Individual o grupal · Clases de 1 hora reloj (60 min) · Horarios flexibles.
  - Material: Se define luego de la entrevista inicial y evaluación de nivel.
  - Aranceles: **$30.000 ARS** por clase por alumno (Argentina) / **USD 30** por clase por alumno (Extranjeros).
  - Promociones: **1ra clase de prueba gratuita** · **10% de descuento** en grupos de 3 alumnos o más.

---

## 2. Paleta de Colores y Tipografía

Extraída de las referencias visuales aprobadas (ver también `DESIGN.md` y `src/styles/global.css`):

| Rol | Color | Hex | Uso |
|---|---|---|---|
| Fondo principal | Marfil / Crema cálido | `#FBF6F3` | Fondo general del sitio |
| Superficie secundaria | Arena / Beige claro | `#EFE7E1` | Tarjetas, footer y bloques destacados |
| Acento cálido | Crema dorado suave | `#F7E8D0` | Fondo de avisos, logo y detalles sobre oscuro |
| Primario / Marca | Verde bosque profundo | `#23382E` | Títulos, botones principales, tarjetas destacadas |
| Texto cuerpo | Gris oliva oscuro | `#4A4A44` | Párrafos y descripciones |
| Acento principal | Rosa empolvado claro | `#CE858A` | Palabras en itálica, subrayado activo, íconos |
| Acento rosa suave | Rosa claro | `#DF9A9E` | Pulsos y acentos suaves |
| Acento secundario | Dorado / Ocre cálido | `#A6894C` | Kickers, guiones y bordes sutiles |

- **Tipografía:**
  - Títulos y marca: **`Playfair Display`** (pesos 500, 600, 700 e itálica para acentos).
  - Cuerpo e interfaz: **`DM Sans`** (reemplazó a *Plus Jakarta Sans* tras la auditoría de `impeccable`).

---

## 3. Stack Técnico, Skills y Reglas de Trabajo

- **Framework:** **Astro 5** (`output: static`, con `prefetchAll: true` en hover) + **Tailwind CSS v4** + **Lucide Icons** (`lucide-astro`).
- **Hosting:** **Cloudflare Workers** (assets estáticos de `dist/` desplegados vía Wrangler en `https://web.masterenglish530.workers.dev`, con opción a conectar dominio propio en Cloudflare).
- **MCPs configurados en el entorno:** Figma (plugin oficial) + Playwright MCP (`@playwright/mcp` en `mcp_config.json`).
- **Skills guardadas en `.agents/skills/`:**
  1. **`impeccable`** *(Prioridad #1)*: Estructura `PRODUCT.md` / `DESIGN.md`, modo `Persuade`, auditoría visual y accesibilidad.
  2. **`design-taste-frontend`** (*Taste Skill*): Criterio de diseño, copy directo, alineación y chequeo responsive (`1440px`, `1024px`, `768px`, `390px`). *Si choca con `impeccable`, prevalece `impeccable` y se consulta al usuario.*
  3. **`web-design-guidelines`** y **`writing-guidelines`**: Guías de UX/accesibilidad y redacción.
  4. **`administrador`**: Orquestación de tareas y subagentes.
- **Nota de entorno Windows:** Si `npm` o `npx` fallan por certificado SSL local en esta PC, usar `$env:NODE_OPTIONS = "--use-system-ca"`.

---

## 4. Lo que YA se hizo (Estado actual)

### Páginas estáticas implementadas (9 rutas en `src/pages/`)
1. `/` (`index.astro`) — **Home:** Hero con ganchos, espacio para video presentación, sección inspiracional con 3 imágenes editoriales generadas (`Londres`, `Estados Unidos`, `Día a día`), Oferta Académica, Metodología & Precios, y espacio para Sobre mí / Testimonios.
2. `/ingles` (`ingles.astro`) — Inglés para Adultos desde 0, Teens y Exámenes Internacionales.
3. `/empresas` (`empresas.astro`) — Inglés con fines específicos (ESP) y beneficio corporativo grupal.
4. `/espanol-extranjeros` (`espanol-extranjeros.astro`) — Español para extranjeros anglosajones (arancel USD 30).
5. `/recursos` (`recursos.astro`) — Espacio para Test de nivel gratuito y guías/materiales descargables.
6. `/contacto` (`contacto.astro`) — Reserva en Calendly y botones directos a WhatsApp, Gmail y `@masterenglish530`.
7. `/privacidad` (`privacidad.astro`) — Política de Privacidad (Ley N° 25.326 Argentina + AAIP + RGPD).
8. `/cookies` (`cookies.astro`) — Política de Cookies transparente (`me_lang`, `me_cookie_consent`, Calendly bajo permiso).
9. `/terminos` (`terminos.astro`) — Términos y Condiciones (modalidad, aranceles, cancelaciones 24 h, propiedad intelectual).

### Navegación, UX y Cumplimiento Legal
- **Logo y marca:** Logo circular (`public/images/logo-masterenglish.jpg`) + texto `masterEnglish` (sin `33`).
- **Menú activo:** Subrayado simple de `2.5px` pegado al texto en `#CE858A` (`.nav-active-underline`).
- **Selector de idioma (`ES` / `EN`):** Pulsador único (ubicado al lado del botón hamburguesa en móviles) con animación rápida de deslizamiento izquierda → derecha y desvanecimiento resistente a clics rápidos.
- **Optimización de carga:** Calendly se carga de forma diferida al hacer clic; fuentes de Google Fonts no bloqueantes; `prefetch` en enlaces.
- **Interacciones:** Menú móvil con apertura suave (`grid-template-rows`), tarjetas `.card-lift` nítidas sin borrosidad al hacer hover, canales de contacto como botones con flecha `↗`.
- **Botón flotante:** Fijo abajo a la derecha (*"Agenda tu Clase"* + etiqueta *"Gratis"* con resplandor sutil), conectado a Calendly, con espacio extra en el footer (`pb-24`) para no tapar enlaces legales.
- **Cookies y Seguridad:** Modal bloqueante con fondo difuminado (`Aceptar todas` / `Solo esenciales` respetando la carga de Calendly y Google Analytics 4 `G-6MGG251BEV`) y `public/_headers` con cabeceras de seguridad y caché para Cloudflare Workers.

---

## 5. Lo que necesitamos y buscamos hacer (Pendiente)

### Contenido real de Natalia (para reemplazar placeholders)
- [ ] **Video de presentación** para el Hero del Home (YouTube/Vimeo o `.mp4` optimizado).
- [ ] **Videos de entrevistas en medios** y **testimonios en video de ex alumnos** (sección Sobre mí & Testimonios del Home).
- [ ] **Fotos reales de viajes y clases** (en formato `.webp` o `.jpg` liviano).
- [ ] **Logo definitivo vectorizado** (opcional a futuro si se desea registrar el isotipo en INPI, ya que el actual fue generado con IA).

### Funcionalidad y Configuraciones
- [ ] **Configurar Calendly (`https://calendly.com/masterenglish530`):** Conectar Google Calendar + Google Meet, definir disponibilidad en hora Argentina (GMT-3), crear evento *"Entrevista inicial + Clase de prueba gratuita"* y sumar preguntas de objetivo y WhatsApp.
- [x] **Test de nivel en persona:** Confirmado que la evaluación la hace Natalia en vivo en la primera clase gratuita (ya reflejado en `/recursos` y Home). *(Opcional: subir guías PDF descargables si Natalia tiene material).*
- [ ] **Revisar plazo de cancelación en `/terminos`:** Confirmar con Natalia si mantiene el aviso previo de **24 horas** o prefiere otro plazo.

### Publicación en Cloudflare (Go-Live) y Buscadores (SEO)
- [x] Alojamiento y SSL activo en **Cloudflare Workers** (`https://web.masterenglish530.workers.dev`).
- [x] **SEO Técnico y Bilingüe Indexable:**
  - Meta verificación de Google Search Console (`google-site-verification`) en `src/layouts/BaseLayout.astro`.
  - `robots.txt` dinámico (`src/pages/robots.txt.ts`) y `sitemap-index.xml` filtrado a rutas comerciales en `astro.config.mjs`.
  - Rutas espejo estáticas en inglés (`/en/`, `/en/english/`, `/en/companies/`, `/en/spanish-for-foreigners/`, `/en/resources/`, `/en/contact/`) con etiquetas `hreflang` (`es`, `en`, `x-default`).
  - JSON-LD (`WebSite` + `EducationalOrganization`) con fundadora, idiomas, catálogo de cursos y alcance geográfico (**Salta, Argentina** presencial + **Online Worldwide**).
- [ ] **Altas externas en buscadores:** Verificar en Google Search Console y enviar `sitemap-index.xml`, importar a Bing Webmaster Tools, crear ficha en Google Business Profile (Salta + clases en línea) y enlazar la web en `@masterenglish530`.
- [ ] *(Opcional a futuro)* Conectar dominio propio en Cloudflare (Custom Domain en Workers): actualizar `SITE_URL` / `astro.config.mjs`, configurar redirección `301` desde `workers.dev`, usar *"Cambio de dirección"* en Google Search Console y actualizar la URL en Google Maps e Instagram.
- [x] Despliegue automático en Cloudflare Workers conectado por `git push` a `main` (`npm run build` + `npx wrangler deploy`).
- [ ] Verificar en producción: velocidad, vistas en celular/PC, apertura de Calendly, Gmail, WhatsApp, Instagram, banner de cookies y eventos en tiempo real de GA4 (`G-6MGG251BEV`).
