## Titanium Gym - Piattaforma Gestionale Palestra
## Prerequisiti

Prima di iniziare, assicurati di avere installato sul tuo computer:

1.  **Node.js** (Versione 18.0.0 o superiore)
    Per verificare se è installato, apri il terminale e scrivi: node -v
2.  **NPM** (Gestore pacchetti, incluso con Node.js)

## Istruzioni di Installazione

Segui questi passaggi per avviare il progetto in locale:

## 1. Estrazione
Estrai l'archivio .zip in una cartella a tua scelta.

## 2. Installazione Dipendenze
Apri il terminale all'interno della cartella del progetto (dove si trova il file `package.json`) ed esegui il comando: npm install

Attendi qualche istante affinché tutte le librerie vengano scaricate.

## 3. Configurazione Database (SQLite)
Il progetto utilizza SQLite come database locale e Prisma ORM. Non è necessaria alcuna configurazione esterna, basta inizializzare il file locale.

1. Generazione Client Prisma
Esegui questo comando nel terminale per collegare il codice al database: npx prisma generate

2. Creazione Tabelle (Push)
Esegui questo comando per creare le tabelle nel file dev.db: npx prisma db push

3. Popolamento Dati (Seeding)
IMPORTANTE: Esegui questo comando per creare l'account Amministratore predefinito e un set di esercizi di base: node prisma/seed.js

4. se si desidera pulire il DB digitare nel terminale: npx prisma db push --force-reset

## 4. Avvio del Progetto
Una volta completata la configurazione del database, avvia il server di sviluppo scrivendo nel terminale: npm run dev
Apri il browser e vai all'indirizzo: http://localhost:3000

## Credenziali di Accesso
Per testare le funzionalità, utilizza le seguenti utenze generate dal Seed:

-Amministratore (Admin Panel)
Accesso a: /admin/dashboard
Email: admin@titanium.it
Password: admin123

Funzionalità: CRUD Esercizi, Visualizzazione Iscritti, Eliminazione Utenti/Schede.

## Nota Importante
Assicurarsi che il file .env sia presente nella cartella principale del progetto prima di avviare i comandi. Esso contiene la stringa di connessione al database locale (DATABASE_URL="file:./dev.db").