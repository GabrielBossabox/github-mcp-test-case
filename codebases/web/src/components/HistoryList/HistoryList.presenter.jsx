import { Link } from 'react-router-dom'
import styles from './HistoryList.module.css'

function formatDate(timestamp) {
  const date = new Date(timestamp)
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

function LoadingSkeleton() {
  return (
    <>
      {[1, 2, 3].map((i) => (
        <div key={i} className={styles.skeleton}>
          <div className={styles.skeletonLine}></div>
          <div className={styles.skeletonLine}></div>
          <div className={styles.skeletonLine}></div>
        </div>
      ))}
    </>
  )
}

export default function HistoryListPresenter({ urls, loading, error }) {
  if (loading) {
    return (
      <div className={styles.container}>
        <h1 className={styles.title}>Histórico</h1>
        <p className={styles.subtitle}>Suas URLs encurtadas</p>
        <div className={styles.list}>
          <LoadingSkeleton />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.container}>
        <h1 className={styles.title}>Histórico</h1>
        <p className={styles.subtitle}>Suas URLs encurtadas</p>
        <div className={styles.errorMessage} data-testid="error-message">
          {error}
        </div>
      </div>
    )
  }

  if (!urls || urls.length === 0) {
    return (
      <div className={styles.container}>
        <h1 className={styles.title}>Histórico</h1>
        <p className={styles.subtitle}>Suas URLs encurtadas</p>
        <div className={styles.emptyState} data-testid="empty-state">
          <div className={styles.emptyIcon}>🔗</div>
          <h2 className={styles.emptyTitle}>Nenhuma URL encurtada ainda</h2>
          <p className={styles.emptyText}>
            Comece criando seu primeiro link curto!
          </p>
          <Link to="/" className={styles.emptyLink}>
            Encurtar URL
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Histórico</h1>
      <p className={styles.subtitle}>
        {urls.length} {urls.length === 1 ? 'URL encurtada' : 'URLs encurtadas'}
      </p>

      <div className={styles.list} data-testid="history-list">
        {urls.map((url) => (
          <div key={url.shortCode} className={styles.card} data-testid="url-card">
            <div className={styles.cardHeader}>
              <span className={styles.cardTitle}>Link Curto</span>
              <span className={styles.date}>{formatDate(url.createdAt)}</span>
            </div>

            <div className={styles.urlGroup}>
              <span className={styles.urlLabel}>URL Original:</span>
              <p className={styles.urlValue}>{url.target}</p>
            </div>

            <div className={styles.urlGroup}>
              <span className={styles.urlLabel}>Link Curto:</span>
              <a
                href={url.shortLink}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.shortLink}
                data-testid="short-link"
              >
                {url.shortLink}
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
