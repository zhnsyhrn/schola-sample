# Schola Design System & Style Guidelines

Welcome to the design documentation for **Schola** (inspired by [Schola Malaysia](https://schola.org.my/en)). This document outlines the typography, color system, UI layout principles, and custom component behaviors for building a premium, modern, and youth-friendly digital career partner.

---

## 1. Core Philosophy & Design Vibe
*   **Youthful & Energetic:** Friendly, inviting, and gamified. High utilization of rounded borders, bold accents, and colorful card layouts.
*   **Highly Intuitive (User-Centred):** Clear screen hierarchy, explicit call-to-actions, and interactive widgets.
*   **Micro-Interactions:** Buttons, chips, and panels react smoothly with hover states and modern transition properties to increase engagement.

---

## 2. Typography
Schola uses **Poppins** as the primary font family to project a clean, modern, and accessible visual tone.

*   **Primary Font Family:** `'Poppins', sans-serif`
*   **Google Fonts Link:**
    ```html
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
    ```
*   **Hierarchy Scale:**
    *   `h1` (Main Headers): `2.25rem` / `36px` | Bold (`700`)
    *   `h2` (Section Headers): `1.75rem` / `28px` | Semi-Bold (`600`)
    *   `h3` (Component Headers): `1.25rem` / `20px` | Medium (`500`)
    *   `body` (Main Text): `1rem` / `16px` | Regular (`400`)
    *   `caption`/`subtext`: `0.875rem` / `14px` | Light/Regular (`300`/`400`)

---

## 3. Color Palette
The color system emphasizes accessibility, vibrant contrast, and readability.

### 3.1 Primary & Neutrals
| Color Variable | HEX Value | Usage |
| :--- | :--- | :--- |
| **Primary (Schola Blue)** | `#34AFFA` | Core theme color, primary buttons, branding headers |
| **Secondary (Teal)** | `#26A69A` | Badges, success messages, secondary call-to-actions |
| **Dark Text** | `#000000DE` | Primary readability layer, headings |
| **Medium Text** | `#0000008A` | Subtitles, descriptive captions, disabled/secondary states |
| **Light BG** | `#FFFFFF` | Core backgrounds, card tiles, layouts |

### 3.2 Accent & Category Colors
High-contrast colors used for distinguishing career paths, quizzes, and specific sections:
*   **Accent Purple:** `#7B1FA2` (Creative, Digital Arts, Tech paths)
*   **Accent Amber:** `#FFA000` (Business, Finance, Leadership)
*   **Accent Coral/Red:** `#C10015` (Healthcare, Emergency Services)
*   **Accent Light Green:** `#81C784` (Environmental science, Sustainability)

---

## 4. UI Components & Layouts

### 4.1 Buttons & Interactive Elements
*   **Primary Buttons:** Fully rounded corners (`border-radius: 28px`), with background `#34AFFA` and white text. Subtle scale transition on hover (`scale(1.03)`).
*   **Chips & Badges:** Oval pills with lightweight borders (`border: 1px solid`) or solid soft opacity (`background: rgba(52, 175, 250, 0.15)`).

### 4.2 Cards
*   Cards use sharp or slightly rounded corners (`border-radius: 8px` or `12px`), drop shadows, and absolute borders.
*   **CSS Example:**
    ```css
    .schola-card {
      background: #ffffff;
      border-radius: 12px;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
      border: 1px solid rgba(0, 0, 0, 0.08);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .schola-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
    }
    ```

### 4.3 Navbars & Header Standard
*   Transparent glassmorphism or clean solid white with thin boundary line (`border-bottom: 1px solid rgba(0, 0, 0, 0.06)`).
*   Sticky positioning to maintain instant navigation access.
