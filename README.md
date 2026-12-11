# Persönliches Haushaltsbuch

## Projektbeschreibung

Persönliches Haushaltsbuch ist eine Webanwendung zur Verwaltung persönlicher Einnahmen und Ausgaben. Die Anwendung ermöglicht das Erfassen, Anzeigen, Bearbeiten und Löschen von Buchungen sowie die Berechnung wichtiger Finanzkennzahlen.

## Funktionen

- Buchungen erstellen
- Buchungen anzeigen
- Buchungen bearbeiten
- Buchungen löschen
- Filter nach Buchungstyp
- Dashboard mit Gesamteinnahmen
- Dashboard mit Gesamtausgaben
- Berechnung des aktuellen Kontostands
- Bestätigungsdialog beim Löschen

## Verwendete Technologien

### Frontend

- HTML
- CSS
- JavaScript

### Backend

- ASP.NET Core Web API
- C#

### Datenbank

- SQLite
- Entity Framework Core

### Versionsverwaltung

- Git
- GitHub

## Projektstruktur

```text
Controllers
│
├── BuchungenController.cs

Data
│
├── HaushaltsbuchContext.cs

Models
│
├── Buchung.cs

wwwroot
│
├── index.html
├── css
│   └── styles.css
└── js
    └── app.js

Documentation
│
├── Projektbeschreibung.md
├── Klassendiagramm.png
└── Screenshot.png
```

## API-Endpunkte

| Methode | Endpunkt | Beschreibung |
|----------|----------|-------------|
| GET | /api/Buchungen | Alle Buchungen abrufen |
| GET | /api/Buchungen/{id} | Einzelne Buchung abrufen |
| POST | /api/Buchungen | Neue Buchung erstellen |
| PUT | /api/Buchungen/{id} | Buchung bearbeiten |
| DELETE | /api/Buchungen/{id} | Buchung löschen |

## Starten des Projekts

1. Repository klonen
2. Projekt in Visual Studio öffnen
3. Datenbank aktualisieren

```powershell
Update-Database
```

4. Projekt mit F5 starten

## UML-Klassendiagramm

Das UML-Klassendiagramm befindet sich im Ordner:

```text
Documentation/Klassendiagramm.png
```

## Dokumentation

Weitere Projektdokumentation befindet sich unter:

```text
Documentation/Projektbeschreibung.md
```

Dort sind die Projektidee, die Architektur, das UML-Klassendiagramm sowie ein Screenshot der Anwendung dokumentiert.

## Autor

Andrii Kuvardin

Projektwoche Umschulung Fachinformatiker für Anwendungsentwicklung
