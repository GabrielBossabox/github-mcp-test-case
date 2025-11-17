import { ref, set, get, query, orderByChild } from 'firebase/database'
import { db } from './firebase-config'

const URL_REGEX = /^https?:\/\/.+/
const STORAGE_KEY = 'url-shortener-data'

// Flag para usar localStorage como fallback
let useLocalStorage = !db

// Helper para usar localStorage
function getLocalData() {
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : {}
  } catch {
    return {}
  }
}

function setLocalData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (error) {
    console.error('Erro ao salvar no localStorage:', error)
  }
}

/**
 * Gera um código curto aleatório de 7 caracteres
 * @returns {string}
 */
function generateShortCode() {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let code = ''
  for (let i = 0; i < 7; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return code
}

/**
 * Valida se a URL possui formato válido (http/https)
 * @param {string} url
 * @returns {boolean}
 */
export function isValidUrl(url) {
  return URL_REGEX.test(url)
}

/**
 * Busca uma URL existente no banco de dados
 * @param {string} targetUrl
 * @returns {Promise<object|null>}
 */
async function findExistingUrl(targetUrl) {
  if (useLocalStorage) {
    const urls = getLocalData()
    for (const shortCode in urls) {
      if (urls[shortCode].target === targetUrl) {
        return urls[shortCode]
      }
    }
    return null
  }

  try {
    const urlsRef = ref(db, 'urls')
    const snapshot = await get(urlsRef)

    if (!snapshot.exists()) {
      return null
    }

    const urls = snapshot.val()

    // Busca se já existe uma URL com o mesmo target
    for (const shortCode in urls) {
      if (urls[shortCode].target === targetUrl) {
        return urls[shortCode]
      }
    }

    return null
  } catch (error) {
    console.warn('Firebase error, switching to localStorage:', error)
    useLocalStorage = true
    return findExistingUrl(targetUrl)
  }
}

/**
 * Cria um link curto para a URL fornecida
 * @param {string} targetUrl
 * @returns {Promise<object>}
 */
export async function createShortUrl(targetUrl) {
  if (!isValidUrl(targetUrl)) {
    throw new Error('URL inválida. Use http:// ou https://')
  }

  // Verifica se a URL já foi encurtada
  const existing = await findExistingUrl(targetUrl)
  if (existing) {
    return existing
  }

  // Gera novo código curto
  const shortCode = generateShortCode()
  const shortLink = `${window.location.origin}/${shortCode}`

  const urlData = {
    shortCode,
    shortLink,
    target: targetUrl,
    createdAt: Date.now(),
  }

  if (useLocalStorage) {
    const urls = getLocalData()
    urls[shortCode] = urlData
    setLocalData(urls)
    return urlData
  }

  try {
    // Salva no Firebase Realtime Database
    await set(ref(db, `urls/${shortCode}`), urlData)
    return urlData
  } catch (error) {
    console.warn('Firebase error, switching to localStorage:', error)
    useLocalStorage = true
    const urls = getLocalData()
    urls[shortCode] = urlData
    setLocalData(urls)
    return urlData
  }
}

/**
 * Busca todos os URLs encurtados, ordenados por data de criação
 * @returns {Promise<array>}
 */
export async function getAllUrls() {
  if (useLocalStorage) {
    const urls = getLocalData()
    return Object.values(urls).sort((a, b) => b.createdAt - a.createdAt)
  }

  try {
    const urlsRef = ref(db, 'urls')
    const snapshot = await get(query(urlsRef, orderByChild('createdAt')))

    if (!snapshot.exists()) {
      return []
    }

    const urls = snapshot.val()

    // Converte objeto em array e ordena por createdAt descendente
    return Object.values(urls).sort((a, b) => b.createdAt - a.createdAt)
  } catch (error) {
    console.warn('Firebase error, switching to localStorage:', error)
    useLocalStorage = true
    return getAllUrls()
  }
}

/**
 * Busca uma URL pelo código curto
 * @param {string} shortCode
 * @returns {Promise<object|null>}
 */
export async function getUrlByShortCode(shortCode) {
  if (useLocalStorage) {
    const urls = getLocalData()
    return urls[shortCode] || null
  }

  try {
    const urlRef = ref(db, `urls/${shortCode}`)
    const snapshot = await get(urlRef)

    if (!snapshot.exists()) {
      return null
    }

    return snapshot.val()
  } catch (error) {
    console.warn('Firebase error, switching to localStorage:', error)
    useLocalStorage = true
    return getUrlByShortCode(shortCode)
  }
}
