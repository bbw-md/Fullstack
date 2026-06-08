#  Fullstack-Gerüst – Spring Boot + React

> **Lernprojekt BBW** – Dieses Gerüst dient als Ausgangspunkt für dein eigenes Fullstack-Projekt.  
> Backend und Frontend sind vollständig verkabelt und lauffähig.  
> Du passt die Klassen auf deine eigene Idee an und erweiterst sie nach Bedarf.

---

##  Technologie-Stack

| Schicht | Technologie | Version |
|---|---|---|
| Backend | Spring Boot | 4.x |
| Sprache | Java | 26 |
| Datenbank | H2 (In-Memory) | – |
| ORM | Spring Data JPA / Hibernate | – |
| Hilfsbibliothek | Lombok | – |
| Frontend | React | 19 |
| Build-Tool | Vite | – |
| Styling | Plain CSS | – |

---

##  Projektstruktur

```
Fullstack/
├── backend/                          # Spring Boot Anwendung
│   └── src/main/java/ch/diethelm/backend/
│       ├── BackendApplication.java   # Startklasse
│       ├── config/
│       │   ├── CorsConfig.java       # CORS-Konfiguration (Frontend ↔ Backend)
│       │   ├── GlobalExceptionHandler.java  # Zentrale Fehlerbehandlung
│       │   └── H2ConsoleConfig.java  # H2-Datenbankkonsole
│       ├── model/
│       │   └── Item.java             # Entity (Datenmodell) → anpassen!
│       ├── repository/
│       │   └── ItemRepository.java   # Datenbankzugriff via JPA
│       ├── service/
│       │   └── ItemService.java      # Geschäftslogik
│       └── controller/
│           └── ItemController.java   # REST-API Endpunkte
│
└── frontend/                         # React Anwendung
    └── src/
        ├── App.jsx                   # Hauptkomponente
        ├── api/
        │   └── api.js                # HTTP-Kommunikation mit dem Backend
        ├── hooks/
        │   └── useItems.js           # Custom Hook (State + CRUD-Logik)
        └── components/
            ├── ItemForm.jsx          # Formular für neue Einträge
            └── ItemList.jsx          # Liste aller Einträge
```

---

##  Projekt starten

### Backend – in der IDE starten
Öffne die Datei `backend/src/main/java/ch/diethelm/backend/BackendApplication.java`  
und klicke auf den grünen **Run**-Button (▶️) neben der `main`-Methode.

✅ Bereit wenn du siehst: `Started BackendApplication in X seconds`

### Frontend – im Terminal starten
```bash
cd frontend
npm install      # nur beim ersten Mal nötig
npm run dev
```
✅ Bereit wenn du siehst: `Local: http://localhost:5173/`

---

## 🌐 URLs

| Was | URL |
|---|---|
|  Frontend (React App) | http://localhost:5173 |
|  Backend REST-API | http://localhost:8080/api/items |
| ️ H2-Datenbankkonsole | http://localhost:8080/h2-console |

### H2-Konsole Login
| Feld | Wert |
|---|---|
| JDBC URL | `jdbc:h2:mem:appdb` |
| User Name | `sa` |
| Password | *(leer lassen)* |

---

## 🏗️ Architektur – 4-Schichten-Modell

```
HTTP-Request
     │
     ▼
┌─────────────┐    Schicht 4   Empfängt HTTP-Anfragen, delegiert an Service
│  Controller │ ─────────────────────────────────────────────────────────────
└─────────────┘
     │
     ▼
┌─────────────┐    Schicht 3   Enthält die Geschäftslogik
│   Service   │ ─────────────────────────────────────────────────────────────
└─────────────┘
     │
     ▼
┌─────────────┐    Schicht 2   Datenbankzugriff via JPA (kein SQL nötig!)
│ Repository  │ ─────────────────────────────────────────────────────────────
└─────────────┘
     │
     ▼
┌─────────────┐    Schicht 1   Repräsentiert eine Zeile in der Datenbanktabelle
│    Model    │ ─────────────────────────────────────────────────────────────
└─────────────┘
     │
     ▼
  Datenbank (H2)
```

### REST-Endpunkte (Beispiel)

| Methode | URL | Bedeutung |
|---|---|---|
| `GET` | `/api/items` | Alle Einträge laden |
| `GET` | `/api/items/{id}` | Einen Eintrag laden |
| `POST` | `/api/items` | Neuen Eintrag erstellen |
| `PUT` | `/api/items/{id}` | Eintrag aktualisieren |
| `DELETE` | `/api/items/{id}` | Eintrag löschen |

---

## ✏️ Gerüst anpassen – Schritt für Schritt

Das Gerüst verwendet den generischen Begriff **„Item"**.  
Ersetze ihn durch deinen Fachbegriff (z. B. `Produkt`, `Film`, `Rezept`, `Student`).

### 1. Backend – Model anpassen
📄 `backend/.../model/Item.java`
- Klasse und Tabellenname umbenennen
- Eigene Felder hinzufügen

### 2. Backend – Repository anpassen
📄 `backend/.../repository/ItemRepository.java`
- Generics auf deine Entity anpassen: `JpaRepository<DeinTyp, Long>`
- Eigene Suchmethoden ergänzen

### 3. Backend – Service anpassen
📄 `backend/.../service/ItemService.java`
- Methodennamen anpassen
- Eigene Geschäftsregeln implementieren

### 4. Backend – Controller anpassen
📄 `backend/.../controller/ItemController.java`
- `@RequestMapping`-Pfad anpassen (z. B. `/api/produkte`)
- Weitere Endpunkte nach Bedarf hinzufügen

### 5. Frontend – API anpassen
📄 `frontend/src/api/api.js`
- `BASE_URL` auf deinen Endpunkt anpassen

### 6. Frontend – Komponenten anpassen
- `ItemForm.jsx` → Formularfelder an deine Datenstruktur anpassen
- `ItemList.jsx` → Anzeige der Felder anpassen

---

## ⚠️ Häufige Fehler

### „Failed to fetch" im Browser
**Ursache:** Das Backend läuft nicht.  
**Lösung:** Terminal 1 prüfen → `./mvnw spring-boot:run` ausführen.

### „Port 8080 already in use"
**Ursache:** Ein anderer Prozess belegt den Port.  
**Lösung:**
```bash
lsof -i :8080       # Prozess-ID herausfinden
kill -9 <PID>       # Prozess beenden
```

### Daten sind nach Backend-Neustart weg
**Das ist normal!** H2 ist eine In-Memory-Datenbank – beim Neustart werden alle Daten gelöscht.  

---

## 🔧 Nützliche Befehle

```bash
# Backend bauen (ohne Tests)
cd backend && ./mvnw package -DskipTests

# Frontend für Produktion bauen
cd frontend && npm run build

# API testen mit curl
curl http://localhost:8080/api/items
curl -X POST http://localhost:8080/api/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Mein Eintrag","description":"Beschreibung"}'
```

---

*BBW | Spring Boot 4.x + React 19 | Java 26*

