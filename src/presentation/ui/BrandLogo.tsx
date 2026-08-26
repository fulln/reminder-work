import styles from "./BrandLogo.module.css";

export function BrandLogo({ compact = false }: { readonly compact?: boolean }) {
  return (
    <span className={styles.brand} data-compact={compact || undefined}>
      {compact ? (
        <svg className={styles.mark} viewBox="0 0 48 48" aria-hidden="true">
          <rect width="48" height="48" rx="13" fill="currentColor" />
          <path
            d="M16 34V20m0 7c2-5 5-7 10-7h2"
            fill="none"
            stroke="var(--color-surface)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="33" cy="34" r="2.5" fill="var(--color-surface)" />
        </svg>
      ) : (
        <span className={styles.wordmark}>
          Reminders<span className={styles.dot}>.</span>
          <span>work</span>
        </span>
      )}
    </span>
  );
}
