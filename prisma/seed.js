const { PrismaClient } = require('@prisma/client') //libreria che ci permette di interagire con il DB
const bcrypt = require('bcryptjs') //libreria per hash delle password

const prisma = new PrismaClient() //creiamo istanza del client Prisma

async function main() {
  console.log('🌱 Inizio popolamento database TitaniumGym...')

  // 1. CREA AMMINISTRATORE
  const passwordAdmin = await bcrypt.hash('admin123', 10)
  const admin = await prisma.amministratore.upsert({
    where: { email: 'admin@titaniumgym.com' },
    update: {},
    create: {
      nome: 'Admin',
      cognome: 'System',
      email: 'admin@titaniumgym.com',
      password: passwordAdmin,
      ruolo: 'superadmin'
    },
  })

  // 2. CREA GRUPPI MUSCOLARI
  const gruppiData = [
    { nome: 'Pettorali', desc: 'Torace' },
    { nome: 'Dorsali', desc: 'Schiena e ampiezza' },
    { nome: 'Gambe', desc: 'Quadricipiti, femorali, polpacci' },
    { nome: 'Spalle', desc: 'Deltoidi' },
    { nome: 'Braccia', desc: 'Bicipiti e Tricipiti' },
    { nome: 'Addome', desc: 'Core' }
  ]

  const gruppiID = {} 
  for (const g of gruppiData) {
    const gruppo = await prisma.gruppoMuscolare.findFirst({ where: { nome: g.nome } }) 
      || await prisma.gruppoMuscolare.create({ data: { nome: g.nome, descrizione: g.desc } }) 
    gruppiID[g.nome] = gruppo.id
  }

  // 3. CREA ESERCIZI (CON I LINK VIDEO)
  const eserciziData = [
    // PETTO
    { nome: 'Panca Piana', gruppo: 'Pettorali', diff: 'Alta', desc: 'Fondamentale per la forza.', link: 'https://www.youtube.com/watch?v=gRVjAtPip0Y' },
    { nome: 'Spinte Manubri 30°', gruppo: 'Pettorali', diff: 'Media', desc: 'Focus petto alto.', link: 'https://www.youtube.com/watch?v=VmB1G1K7v94' },
    { nome: 'Croci ai Cavi', gruppo: 'Pettorali', diff: 'Bassa', desc: 'Isolamento e pump.', link: null },
    { nome: 'Dips', gruppo: 'Pettorali', diff: 'Alta', desc: 'Parallele per petto e tricipiti.', link: null },
    
    // DORSO
    { nome: 'Trazioni alla sbarra', gruppo: 'Dorsali', diff: 'Alta', desc: 'Il re della schiena.', link: 'https://www.youtube.com/watch?v=eGo4IYlbE5g' },
    { nome: 'Rematore Bilanciere', gruppo: 'Dorsali', diff: 'Alta', desc: 'Spessore della schiena.', link: null },
    { nome: 'Lat Machine', gruppo: 'Dorsali', diff: 'Media', desc: 'Ampiezza dorso.', link: null },
    { nome: 'Pulley Basso', gruppo: 'Dorsali', diff: 'Media', desc: 'Focus centro schiena.', link: null },
    
    // GAMBE
    { nome: 'Squat', gruppo: 'Gambe', diff: 'Alta', desc: 'Accosciata completa.', link: 'https://www.youtube.com/watch?v=MVMNk0HiTMk' },
    { nome: 'Leg Press', gruppo: 'Gambe', diff: 'Media', desc: 'Spinta macchinario.', link: null },
    { nome: 'Affondi', gruppo: 'Gambe', diff: 'Media', desc: 'Unilaterale.', link: null },
    { nome: 'Leg Extension', gruppo: 'Gambe', diff: 'Bassa', desc: 'Isolamento quadricipiti.', link: null },
    { nome: 'Leg Curl', gruppo: 'Gambe', diff: 'Bassa', desc: 'Isolamento femorali.', link: null },
    { nome: 'Calf Raise', gruppo: 'Gambe', diff: 'Bassa', desc: 'Polpacci in piedi.', link: null },

    // SPALLE
    { nome: 'Military Press', gruppo: 'Spalle', diff: 'Alta', desc: 'Lento avanti in piedi.', link: 'https://www.youtube.com/watch?v=2yjwXTZQDDI' },
    { nome: 'Alzate Laterali', gruppo: 'Spalle', diff: 'Bassa', desc: 'Deltoide laterale.', link: null },
    { nome: 'Face Pull', gruppo: 'Spalle', diff: 'Bassa', desc: 'Deltoide posteriore e postura.', link: null },

    // BRACCIA
    { nome: 'Curl Bilanciere', gruppo: 'Braccia', diff: 'Bassa', desc: 'Massa bicipiti.', link: null },
    { nome: 'Hammer Curl', gruppo: 'Braccia', diff: 'Bassa', desc: 'Brachiale.', link: null },
    { nome: 'French Press', gruppo: 'Braccia', diff: 'Media', desc: 'Massa tricipiti.', link: null },
    { nome: 'Push Down', gruppo: 'Braccia', diff: 'Bassa', desc: 'Tricipiti ai cavi.', link: null },

    // ADDOME
    { nome: 'Crunch', gruppo: 'Addome', diff: 'Bassa', desc: 'Flessione busto.', link: null },
    { nome: 'Plank', gruppo: 'Addome', diff: 'Media', desc: 'Isometria.', link: null }
  ]

  const eserciziID = {}
  for (const es of eserciziData) {
    const esercizio = await prisma.esercizio.findFirst({ where: { nome: es.nome } }) 
      || await prisma.esercizio.create({
          data: {
            nome: es.nome,
            descrizione_tecnica: es.desc,
            difficolta: es.diff,
            link_video: es.link,
            adminId: admin.id,
            gruppoId: gruppiID[es.gruppo]// associazione al gruppo muscolare
          }
        })
    eserciziID[es.nome] = esercizio.id
  }

  // 4. TROVA L'UTENTE APPENA REGISTRATO
  // Questo cerca il primo atleta nel DB (quello che hai appena creato)
  const atleta = await prisma.atleta.findFirst()

  if (atleta) {
    console.log(`👤 Utente trovato: ${atleta.email}. Creazione schede...`)
    
    // SCHEDA A: FULL BODY
    await prisma.scheda.create({
        data: {
            nome_scheda: "Full Body A",
            atletaId: atleta.id,
            note_generali: "Scheda di condizionamento generale.",
            esercizi: {
                create: [
                    { esercizioId: eserciziID['Squat'], numero_serie: 3, numero_ripetizioni: 10, recupero_secondi: 90, ordine_esecuzione: 1 },
                    { esercizioId: eserciziID['Panca Piana'], numero_serie: 3, numero_ripetizioni: 10, recupero_secondi: 90, ordine_esecuzione: 2 },
                    { esercizioId: eserciziID['Lat Machine'], numero_serie: 3, numero_ripetizioni: 12, recupero_secondi: 60, ordine_esecuzione: 3 },
                    { esercizioId: eserciziID['Military Press'], numero_serie: 3, numero_ripetizioni: 12, recupero_secondi: 60, ordine_esecuzione: 4 },
                    { esercizioId: eserciziID['Crunch'], numero_serie: 3, numero_ripetizioni: 15, recupero_secondi: 45, ordine_esecuzione: 5 },
                ]
            }
        }
    })

    // SCHEDA B: UPPER BODY
    await prisma.scheda.create({
        data: {
            nome_scheda: "Upper Body",
            atletaId: atleta.id,
            note_generali: "Focus parte alta.",
            esercizi: {
                create: [
                    { esercizioId: eserciziID['Panca Piana'], numero_serie: 4, numero_ripetizioni: 8, recupero_secondi: 120, ordine_esecuzione: 1 },
                    { esercizioId: eserciziID['Trazioni alla sbarra'], numero_serie: 4, numero_ripetizioni: 8, recupero_secondi: 120, ordine_esecuzione: 2 },
                    { esercizioId: eserciziID['Military Press'], numero_serie: 3, numero_ripetizioni: 10, recupero_secondi: 90, ordine_esecuzione: 3 },
                    { esercizioId: eserciziID['Curl Bilanciere'], numero_serie: 3, numero_ripetizioni: 12, recupero_secondi: 60, ordine_esecuzione: 4 },
                    { esercizioId: eserciziID['French Press'], numero_serie: 3, numero_ripetizioni: 12, recupero_secondi: 60, ordine_esecuzione: 5 },
                ]
            }
        }
    })

    // SCHEDA C: LOWER BODY
    await prisma.scheda.create({
        data: {
            nome_scheda: "Lower Body",
            atletaId: atleta.id,
            note_generali: "Focus gambe.",
            esercizi: {
                create: [
                    { esercizioId: eserciziID['Squat'], numero_serie: 4, numero_ripetizioni: 6, recupero_secondi: 120, ordine_esecuzione: 1 },
                    { esercizioId: eserciziID['Affondi'], numero_serie: 3, numero_ripetizioni: 10, recupero_secondi: 90, ordine_esecuzione: 2 },
                    { esercizioId: eserciziID['Leg Extension'], numero_serie: 3, numero_ripetizioni: 15, recupero_secondi: 60, ordine_esecuzione: 3 },
                    { esercizioId: eserciziID['Leg Curl'], numero_serie: 3, numero_ripetizioni: 15, recupero_secondi: 60, ordine_esecuzione: 4 },
                    { esercizioId: eserciziID['Calf Raise'], numero_serie: 4, numero_ripetizioni: 15, recupero_secondi: 45, ordine_esecuzione: 5 },
                ]
            }
        }
    })

    console.log('✅ Schede assegnate correttamente!')
  } else {
    console.log('⚠️ Nessun atleta trovato. Registrati sul sito prima di lanciare il seed per avere le schede.')
  }
  
  console.log('🏁 Popolamento completato!')
}

main()
  .then(async () => { await prisma.$disconnect() }) // disconnettiamo prisma per liberare memoria
  .catch(async (e) => { console.error(e); await prisma.$disconnect(); process.exit(1) }) //gestione errori e chiusura connessione al DB