import { initializeApp } from 'firebase/app'
import { getDatabase } from 'firebase/database'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL,
}

let db = null

// Verifica se as credenciais são válidas (não são dummy/de teste)
const hasValidCredentials =
  firebaseConfig.apiKey &&
  firebaseConfig.projectId &&
  firebaseConfig.databaseURL &&
  !firebaseConfig.apiKey.includes('Dummy') &&
  !firebaseConfig.projectId.includes('test')

if (hasValidCredentials) {
  try {
    const app = initializeApp(firebaseConfig)
    db = getDatabase(app)
  } catch (error) {
    console.warn('Firebase initialization failed, will use localStorage fallback:', error)
  }
} else {
  console.info('Using localStorage mode (Firebase credentials not configured or are test credentials)')
}

export { db }
