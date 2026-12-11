# Projektbeschreibung

## Projektname

Persönliches Haushaltsbuch

---

## Projektidee

Das Projekt „Persönliches Haushaltsbuch“ ist eine Webanwendung zur Verwaltung persönlicher Finanzen. 
Benutzer können Einnahmen und Ausgaben erfassen, anzeigen, bearbeiten und löschen.

---

## Projektziel

Ziel der Anwendung ist die einfache Verwaltung persönlicher Einnahmen und Ausgaben. 
Der Benutzer erhält außerdem einen Überblick über seine finanzielle Situation durch die Anzeige von Gesamteinnahmen, 
Gesamtausgaben und Kontostand.

---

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

---

## Fachliches Modell

### Buchung

| Attribut | Datentyp |
|-----------|-----------|
| Id | int |
| Datum | DateOnly |
| Beschreibung | string |
| Betrag | decimal |
| Kategorie | string |
| Typ | string |

### Typ

- Einnahme
- Ausgabe

---

## UML-Klassendiagramm

Das folgende UML-Klassendiagramm zeigt die Struktur der Anwendung.

![UML-Klassendiagramm](Klassendiagramm.png)

---

## Screenshot der Anwendung

Die folgende Abbildung zeigt die Benutzeroberfläche der Anwendung.

![Screenshot der Anwendung](Screenshot.png)

---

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
```

---

## Architektur

Die Anwendung verwendet eine Client-Server-Architektur.

Frontend (HTML, CSS, JavaScript)

↓

ASP.NET Core Web API

↓

Entity Framework Core

↓

SQLite-Datenbank

Die Kommunikation erfolgt über HTTP und JSON.

---

## Implementierte Funktionen

### CRUD

- Buchung erstellen
- Buchung anzeigen
- Buchung bearbeiten
- Buchung löschen

### Dashboard

- Gesamteinnahmen anzeigen
- Gesamtausgaben anzeigen
- Kontostand berechnen

### Filter

- Filterung nach Buchungstyp

### Benutzeroberfläche

- Formular zur Erfassung von Buchungen
- Dynamische Tabelle
- Bestätigungsdialog beim Löschen
- Farbliche Hervorhebung von Einnahmen und Ausgaben

---

## Herausforderungen

Während der Entwicklung traten kleinere Probleme bei der Berechnung der Dashboard-Werte auf. Ursache war die Reihenfolge der Berechnung 
im JavaScript-Code. Nach der Analyse konnte das Problem behoben werden.

---

## Fazit

Das Projektziel wurde erfolgreich erreicht. Es wurde eine Webanwendung zur Verwaltung persönlicher Einnahmen und Ausgaben umgesetzt. 
Die Anwendung unterstützt die vollständige CRUD-Funktionalität über eine REST-API und bietet zusätzlich ein Dashboard zur finanziellen Übersicht.