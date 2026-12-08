# Login-App
Registrierung, Login und eine Seite nur für angemeldete Nutzer.
**Frontend:** React, TypeScript, Vite 
**Backend:** Django 
**Datenbank:** SQLite

## Voraussetzungen

Python 3.10 oder neuer 
 
Node.js 18 oder neuer

## Starten

**Backend:** ein Terminal öffnen
```
cd backend
python -m venv venv
```
Virtuelle Umgebung aktivieren:(Ich habe mehrere Django-Projekte, deshalb habe ich mit einer virtuellen Umgebung gearbeitet)
- Mac / Linux: `source venv/bin/activate`
- Windows: `venv\Scripts\activate`
```
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
Das Backend läuft dann unter **http://localhost:8000**, die API unter `/api/`.




**Frontend:** ein neues Terminal öffnen 
```
cd frontend
npm install
npm run dev
```
Dann **http://localhost:5173** öffnen.


## Tests

```
cd backend
python manage.py test
```


## API

| Methode | URL | Was passiert |
|---|---|---|
| POST | `/api/register` | registrieren und direkt anmelden |
| POST | `/api/login` | anmelden |
| POST | `/api/logout` | abmelden |
| GET | `/api/me` | angemeldeter Nutzer |