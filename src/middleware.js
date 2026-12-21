import { NextResponse } from 'next/server'
import { jwtVerify } from 'jose' // Ci serve per verificare token

const publicRoutes = ['/login', '/', '/register']

export async function middleware(request) { // Gestisce l'accesso alle pagine
  const path = request.nextUrl.pathname
  const isPublicRoute = publicRoutes.includes(path)
  const cookie = request.cookies.get('session')?.value // Leggiamo il cookie della sessione, se non esiste utente non loggato

  // 1. PROTEZIONE BASE: se non siamo loggati e proviamo ad accedere a pagine protette
  if (!isPublicRoute && !cookie) {
    return NextResponse.redirect(new URL('/login', request.nextUrl))
  }

  // 2. PROTEZIONE ADMIN: Se provi ad andare in area Admin
  if (path.startsWith('/admin')) {
    if (!cookie) {
        return NextResponse.redirect(new URL('/login', request.nextUrl))
    }

    try {
        // Decifriamo il cookie per leggere il RUOLO
        const secretKey = new TextEncoder().encode(process.env.SESSION_SECRET || 'chiave-segreta-super-difficile')
        const { payload } = await jwtVerify(cookie, secretKey)

        // SE NON SEI ADMIN -> Ti rimando alla tua dashboard da atleta
        if (payload.ruolo !== 'admin') {
            return NextResponse.redirect(new URL('/dashboard', request.nextUrl))
        }

    } catch (error) {
        return NextResponse.redirect(new URL('/login', request.nextUrl))
    }
  }

  return NextResponse.next()
}


//applico middleware a pagine vere del sito, escludo API e risorse statiche
export const config = { 
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}