import { useState } from 'react'
import styles from './UrlShortener.module.css'

export default function UrlShortenerPresenter({
  url,
  setUrl,
  onSubmit,
  loading,
  error,
  result,
}) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    if (result?.shortLink) {
      await navigator.clipboard.writeText(result.shortLink)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit()
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Encurtador de URL</h1>
      <p className={styles.subtitle}>
        Transforme links longos em URLs curtas e compartilháveis
      </p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.inputGroup}>
          <label htmlFor="url-input" className={styles.label}>
            Cole sua URL aqui
          </label>
          <input
            id="url-input"
            type="text"
            className={`${styles.input} ${error ? styles.error : ''}`}
            placeholder="https://exemplo.com/sua-url-muito-longa"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={loading}
            data-testid="url-input"
          />
        </div>

        <button
          type="submit"
          className={styles.button}
          disabled={loading || !url.trim()}
          data-testid="shorten-button"
        >
          {loading ? (
            <>
              <span className={styles.spinner}></span>
              Encurtando...
            </>
          ) : (
            'Encurtar'
          )}
        </button>
      </form>

      {error && (
        <div className={styles.errorMessage} data-testid="error-message">
          {error}
        </div>
      )}

      {result && (
        <div className={styles.resultCard} data-testid="result-card">
          <div className={styles.resultTitle}>
            ✓ Link curto criado com sucesso!
          </div>

          <div className={styles.resultContent}>
            <div className={styles.urlGroup}>
              <span className={styles.urlLabel}>URL original:</span>
              <span className={styles.urlValue}>{result.target}</span>
            </div>

            <div className={styles.urlGroup}>
              <span className={styles.urlLabel}>Link curto:</span>
              <a
                href={result.shortLink}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.shortLink}
                data-testid="short-link"
              >
                {result.shortLink}
              </a>
            </div>

            <button
              type="button"
              className={`${styles.copyButton} ${copied ? styles.copied : ''}`}
              onClick={handleCopy}
              data-testid="copy-button"
            >
              {copied ? '✓ Copiado!' : '📋 Copiar link'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
