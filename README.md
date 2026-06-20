# 🎮 GameShelf

Catálogo de videojuegos desarrollado con **Angular**, donde puedes explorar una colección de juegos, buscarlos por nombre, cambiar entre vista de lista y vista de cuadrícula, y guardar tus favoritos de forma persistente.

![Angular](https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![SCSS](https://img.shields.io/badge/SCSS-CC6699?logo=sass&logoColor=white)

## 📸 Capturas

**Vista lista con favoritos**
![Catálogo y favoritos](screenshots/catalogo-y-favoritos.png)

**Vista cuadrícula (grid)**
![Vista grid](screenshots/vista-grid.png)

**Estado vacío de favoritos**
![Sin favoritos](screenshots/lista-favoritos-vacia.png)

## ✨ Funcionalidades

- 🔍 **Buscador en tiempo real** por nombre de juego
- 🗂️ **Doble vista** — alterna entre vista de lista detallada y vista de cuadrícula
- ❤️ **Sistema de favoritos** — añade y elimina juegos de tu lista personal
- 💾 **Persistencia** — tus favoritos se mantienen aunque recargues la página
- 🔢 **Contador de favoritos** visible en el menú de navegación

## 🛠️ Tecnologías

- **Angular 21** — framework principal
- **TypeScript** — tipado estático
- **SCSS** — estilos con preprocesador
- **RxJS** — gestión reactiva (Angular core)
- **LocalStorage API** — persistencia de datos en el navegador

## 🚀 Instalación y ejecución en local

Clona el repositorio:

```bash
git clone https://github.com/EffyCarsfleitz/GameShelf.git
cd GameShelf
```

Instala las dependencias:

```bash
npm install
```

Levanta el servidor de desarrollo:

```bash
ng serve
```

Abre tu navegador en `http://localhost:4200`

## 📂 Estructura del proyecto

```
src/app/
├── lista-videojuegos/    # Catálogo principal con buscador y vistas
├── lista-favoritos/      # Lista de juegos favoritos
├── tarjeta/               # Componente reutilizable de tarjeta de juego
├── menu/                  # Navegación principal
├── main/                  # Contenedor de catálogo + favoritos
├── services/
│   └── favorito.ts        # Lógica de favoritos y persistencia
├── Model/
│   └── dataGame.ts         # Interfaz de datos de un videojuego
├── app-module.ts           # Módulo raíz de la aplicación
└── app-routing-module.ts   # Configuración de rutas

src/assets/
└── mockGame.ts              # Datos de los videojuegos del catálogo
```

## 🗺️ Próximas mejoras

- [ ] Modo claro / oscuro
- [ ] Lista de reproducción musical para acompañar la navegación por el catálogo

## 👩‍💻 Autora

Desarrollado por **Elisabeth Carmona Balaguer**

[GitHub](https://github.com/EffyCarsfleitz) · [LinkedIn](https://www.linkedin.com/in/elisabeth-carmona-balaguer-34306522a/)

---

⭐ Si te ha gustado el proyecto, ¡no olvides dejar una estrella!
