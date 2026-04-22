# CLAUDE.md - Proyecto: Argos Mind (Versión Clean & AI-Ready)

## 👁️ Visión del Proyecto
Infraestructura de "Disponibilidad Cognitiva" (Slots de 28h). Código ultra-limpio diseñado para ser leído y modificado fácilmente por agentes de IA en el futuro.

---

## 🛠️ Stack Tecnológico (Zero Dependencies)

| Tecnología | Propósito | Implementación |
| :--- | :--- | :--- |
| **Astro 4.x** | Framework | Modo Static (SSG). Estructura basada en componentes. |
| **Vanilla CSS** | Estilos | CSS Puro con variables globales. Enfoque **Mobile-First**. |
| **Firebase Hosting** | Alojamiento | Plan Spark (€0/mes). |
| **Formspree** | Captación Leads | Envío de formularios directo a email. |
| **WhatsApp Link** | Cierre | Enlace directo a WhatsApp personal. |

---

## 📂 Arquitectura de Páginas (Estructura de Contenido)

### 1. Home (`index.astro`)
- **Mensaje:** Argos Mind - Disponibilidad sin fatiga.
- **Contenido:** - Explicación del modelo Atleta Mental (28h vs 40h).
  - Sectores: Hospitality, Agencias de Viajes, Real Estate, Servicios VIP.
  - Resumen de beneficios: 0% Burnout, 100% Precisión IA.

### 2. Los Slots de Disponibilidad (`slots.astro`)
- **Alpha Slot:** 10h L-V (€2,400).
- **Delta Slot:** 16h 7/7 (€4,200).
- **Omega Slot:** 24/7 Total (€6,500).
- **Detalle Técnico:** Cómo se dividen los turnos para garantizar frescura mental.

### 3. Metodología (`metodo.astro`)
- **Cerebro Digital:** Uso de IA con datos propios del cliente (RAG).
- **Talento Humano:** Selección de élite y condiciones laborales premium.

### 4. Contacto (`contacto.astro`)
- **Formulario Funcional:**
  - Nombre del Negocio / Sector / Volumen (Habitaciones o Clientes).
  - Selector de Slot de interés.
- **Flujo:** Envío a Formspree -> Redirección a WhatsApp.

---

## 📱 Guía de Estructura Responsiva (Mobile-First)
Para garantizar la experiencia en móvil sin frameworks:
- Uso de **CSS Flexbox/Grid** para layouts adaptables.
- **Variables CSS** para colores y tipografía (fácil de cambiar por una IA después).
- **Media Queries** simples para tablets y escritorio.
- Imágenes con `loading="lazy"` para velocidad máxima.

---

## 🚀 Configuración para Firebase (Static)
