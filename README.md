# Portix OS — Landing Page

> Sitio web oficial de Portix OS, un kernel x86_64 escrito en Rust desde cero, sin Linux, sin libc, sin GRUB.

---

## 🎯 Visión del proyecto

Portix OS es la prueba de que con curiosidad y disciplina se pueden alcanzar niveles de ingeniería profesional construyendo desde cero. Esta landing page busca comunicar esa visión de forma cinematográfica y editorial — no solo mostrar un proyecto, sino contar una historia.

---

## 🎨 Identidad visual

| Elemento | Decisión |
|---|---|
| Fondo | Negro puro `#000000` |
| Tipografía principal | Playfair Display (serif, editorial) |
| Tipografía secundaria | Geist Sans / Geist Mono |
| Color de texto | Blanco `#ffffff` y escala de `zinc` |
| Efecto de títulos | `WebkitTextStroke` outlined en segunda línea |
| Estética general | Cinematográfica oscura, tipo revista de lujo |
| Imagen hero | Mano cromada x86 al 65% de opacidad |

### Paleta de colores
Negro        #000000  → fondo principal
Blanco       #ffffff  → títulos y botones
zinc-400     #a1a1aa  → texto secundario
zinc-600     #52525b  → texto terciario
zinc-700     #3f3f46  → bordes y líneas
zinc-900     #18181b  → separadores
zinc-950     #09090b  → tarjetas

---

## 🛠️ Tecnologías

| Tecnología | Uso |
|---|---|
| Next.js 14 | Framework principal |
| Tailwind CSS v4 | Estilos utilitarios |
| Framer Motion | Animaciones de scroll y entrada |
| Lucide React | Iconografía |
| TypeScript | Tipado estático |

---

## 🗂️ Arquitectura
app/
components/
Navbar.tsx        → navegación sticky con hamburguesa móvil
Hero.tsx          → sección fullscreen con imagen cromada
Historia.tsx      → timeline del origen del proyecto
Galeria.tsx       → carrusel automático de capturas
Caracteristicas.tsx → grid de 3 tarjetas con hover
Stats.tsx         → contadores animados al hacer scroll
Vision.tsx        → sección editorial con texto gigante
CTA.tsx           → call to action con links
Footer.tsx        → EOF con navegación
page.tsx            → orquestador principal (26 líneas)
globals.css         → estilos globales y variables
public/
hero-object.webp    → imagen principal del hero

---

## 📐 Diseño artístico

- **Numeración de secciones**: `01` → `06` + `EOF` como separadores editoriales
- **Líneas horizontales**: divisores tipo revista entre secciones
- **Texto decorativo de fondo**: palabras gigantes con opacidad 0.03
- **HUD decorativo**: coordenadas y versión en esquinas del hero
- **Esquinas cromadas**: bordes en las 4 esquinas del hero
- **Contadores animados**: números que suben al entrar en viewport
- **Efecto outlined**: segunda línea de títulos con `WebkitTextStroke`

---

## 🚀 Cómo correr el proyecto

```bash
git clone https://github.com/Alyy0038/portix-pagina.git
cd portix-pagina
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## 📋 Estado del proyecto

- [x] Hero cinematográfico
- [x] Timeline de historia
- [x] Galería con carrusel
- [x] Características con hover
- [x] Estadísticas animadas
- [x] Sección de visión
- [x] CTA con links reales
- [x] Navbar responsive + hamburguesa móvil
- [x] Refactorización por componentes
- [ ] Página de documentación
- [ ] API conectada a GitHub

---

*© 2025 Portix OS — Construido desde cero.*