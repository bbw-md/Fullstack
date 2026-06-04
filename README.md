# 📝 Aufgabenverwaltung – Fullstack Lernprojekt

Ein vollständiges Fullstack-Projekt für Lernende.  
Zeigt wie **Spring Boot** (Backend) und **React** (Frontend) zusammenarbeiten.

> 📖 **Schritt-für-Schritt Anleitung für Lernende:** [LERNGUIDE.md](./LERNGUIDE.md)

---

## 🏗️ Architektur-Überblick

```
┌─────────────────────────────────────────────────────────────┐
│                        BROWSER                              │
│  React Frontend  (http://localhost:5173)                    │
│  ┌──────────┐  ┌──────────┐  ┌──────────────────────────┐  │
│  │ TodoForm │  │ TodoList │  │    useTodos (Hook)        │  │
│  └──────────┘  │ TodoItem │  │  useState / useEffect     │  │
│                └──────────┘  └──────────────────────────┘  │
└──────────────────────────┬──────────────────────────────────┘
                           │ HTTP (fetch / JSON)
                           │ GET /api/todos
                           │ POST /api/todos
                           │ PUT /api/todos/{id}
                           │ DELETE /api/todos/{id}
                           ▼
┌─────────────────────────────────────────────────────────────┐
│              Spring Boot Backend (http://localhost:8080)     │
│                                                             │
│  TodoController  →  TodoService  →  TodoRepository          │
│  (REST-API)         (Logik)         (Datenbankzugriff)      │
│                                          │                  │
│                                          ▼                  │
│                                    H2-Datenbank             │
│                                  (In-Memory)                │
└─────────────────────────────────────────────────────────────┘
```

---

## 🚀 Schnellstart

### 1. Backend starten

```bash
cd backend
./mvnw spring-boot:run
```

Das Backend startet auf **http://localhost:8080**

### 2. Frontend starten

```bash
cd frontend
npm install
npm run dev
```

Das Frontend startet auf **http://localhost:5173**

---

## 📁 Projektstruktur

```
Fullstack/
├── backend/
│   └── src/main/java/ch/diethelm/backend/
│       ├── BackendApplication.java       ← Einstiegspunkt
│       ├── model/
│       │   └── Todo.java                 ← JPA-Entity (Datenmodell)
│       ├── repository/
│       │   └── TodoRepository.java       ← Datenbankzugriff
│       ├── service/
│       │   └── TodoService.java          ← Geschäftslogik
│       ├── controller/
│       │   └── TodoController.java       ← REST-API Endpunkte
│       └── config/
│           ├── CorsConfig.java           ← CORS-Konfiguration
│           ├── DataInitializer.java      ← Beispieldaten
│           └── GlobalExceptionHandler.java ← Fehlerbehandlung
│
└── frontend/
    └── src/
        ├── App.jsx                       ← Hauptkomponente
        ├── api/
        │   └── todoApi.js                ← HTTP-API-Aufrufe
        ├── hooks/
        │   └── useTodos.js               ← Custom React Hook
        └── components/
            ├── TodoForm.jsx              ← Formular (neue Aufgabe)
            ├── TodoList.jsx              ← Liste mit Filter
            └── TodoItem.jsx              ← Einzelne Aufgabe
```

---

## 🔌 REST-API Endpunkte

| Methode  | URL                        | Beschreibung             | Status |
|----------|----------------------------|--------------------------|--------|
| `GET`    | `/api/todos`               | Alle Todos abrufen       | 200    |
| `GET`    | `/api/todos?completed=true`| Gefiltert abrufen        | 200    |
| `GET`    | `/api/todos/{id}`          | Ein Todo abrufen         | 200    |
| `POST`   | `/api/todos`               | Neues Todo erstellen     | 201    |
| `PUT`    | `/api/todos/{id}`          | Todo aktualisieren       | 200    |
| `PATCH`  | `/api/todos/{id}/toggle`   | Status umschalten        | 200    |
| `DELETE` | `/api/todos/{id}`          | Todo löschen             | 204    |

### Beispiel: Todo erstellen (POST)
```json
{
  "title": "Spring Boot lernen",
  "description": "REST-APIs mit Spring Boot erstellen"
}
```

---

## 🛠️ Technologie-Stack

### Backend
| Technologie | Zweck |
|-------------|-------|
| **Spring Boot** | Anwendungs-Framework |
| **Spring Web MVC** | REST-Controller, HTTP-Handling |
| **Spring Data JPA** | Datenbankzugriff (kein SQL nötig!) |
| **Hibernate** | ORM (Object-Relational Mapping) |
| **H2 Database** | In-Memory Datenbank (kein Setup) |
| **Lombok** | Reduziert Boilerplate (@Data, @Builder) |

### Frontend
| Technologie | Zweck |
|-------------|-------|
| **React 19** | UI-Bibliothek (Komponentenbasiert) |
| **Vite** | Build-Tool & Dev-Server |
| **fetch API** | HTTP-Anfragen (eingebaut im Browser) |
| **CSS Custom Properties** | Design-Token / Theming |

---

## 🎓 Lernziele

### Backend
- [ ] **JPA Entity** verstehen (`@Entity`, `@Id`, `@Column`)
- [ ] **Repository Pattern** anwenden (`JpaRepository`)
- [ ] **Service Layer** für Geschäftslogik nutzen
- [ ] **REST-Controller** mit allen CRUD-Endpunkten
- [ ] **HTTP-Statuscodes** richtig einsetzen (200, 201, 204, 404)
- [ ] **CORS** konfigurieren
- [ ] **Exception Handling** mit `@RestControllerAdvice`
- [ ] **H2-Konsole** zur Datenbankinspektion nutzen

### Frontend
- [ ] **React-Komponenten** erstellen und verschachteln
- [ ] **useState** für lokalen State verwenden
- [ ] **useEffect** für API-Aufrufe beim Start
- [ ] **Custom Hook** (`useTodos`) verstehen und erweitern
- [ ] **Controlled Components** für Formulare
- [ ] **Conditional Rendering** (`{condition && <JSX />}`)
- [ ] **Listen-Rendering** mit `.map()` und `key`-Prop
- [ ] **Prop Drilling** (Callbacks von oben nach unten)

---

## 🔍 Nützliche URLs

| URL | Beschreibung |
|-----|-------------|
| http://localhost:5173 | React Frontend |
| http://localhost:8080/api/todos | REST-API (JSON) |
| http://localhost:8080/h2-console | Datenbank-Webkonsole |

### H2-Konsole Login
- **JDBC URL:** `jdbc:h2:mem:tododb`
- **User:** `sa`
- **Password:** *(leer lassen)*

---

## 💡 Erweiterungsideen für Lernende

1. **Suchfunktion** – Todos nach Titel filtern (Backend: `findByTitleContainingIgnoreCase`)
2. **Prioritäten** – HIGH/MEDIUM/LOW Priorität hinzufügen
3. **Fälligkeitsdatum** – `dueDate`-Feld zur Entity hinzufügen
4. **Validierung** – `@NotBlank`, `@Size` mit Spring Validation
5. **PostgreSQL** – H2 durch eine echte Datenbank ersetzen
6. **Unit Tests** – `@SpringBootTest`, `MockMvc`, JUnit 5
7. **React Router** – Mehrere Seiten/Ansichten hinzufügen
