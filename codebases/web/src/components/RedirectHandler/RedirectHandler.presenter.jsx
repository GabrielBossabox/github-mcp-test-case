import { Link } from 'react-router-dom'
import styles from './RedirectHandler.module.css'

export default function RedirectHandlerPresenter({ loading, error }) {
  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <h1 className={styles.loadingText}>Redirecionando...</h1>
          <p className={styles.loadingSubtext}>
            Aguarde enquanto buscamos o link original
          </p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error} data-testid="error-404">
          <div className={styles.errorIcon}>🔍</div>
          <h1 className={styles.errorTitle}>Link não encontrado</h1>
          <p className={styles.errorMessage}>
            O link curto que você tentou acessar não existe ou foi removido.
            Verifique se o endereço está correto.
          </p>
          <div className={styles.errorActions}>
            <Link to="/" className={styles.button}>
              Criar novo link
            </Link>
            <Link to="/historico" className={`${styles.button} ${styles.buttonSecondary}`}>
              Ver histórico
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return null
}
