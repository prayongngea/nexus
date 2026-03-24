import styles from './Spinner.module.css'

export default function Spinner({ text = 'Chargement…' }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.orb}>
        <div className={styles.ring} />
        <div className={styles.ringOuter} />
        <div className={styles.dot} />
      </div>
      {text && <p className={styles.text}>{text}</p>}
    </div>
  )
}
