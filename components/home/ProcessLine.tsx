import styles from "./ProcessLine.module.css";

type Stage = { step: string; description: string };

export function ProcessLine({ stages }: { stages: Stage[] }) {
  return (
    <ol className={styles.timeline}>
      {stages.map(({ step, description }, index) => (
        <li key={step} style={{ animationDelay: `${300 + index * 900}ms` }}>
          {index < stages.length - 1 && <span className={styles.track} aria-hidden="true" />}
          <span className={styles.node} aria-hidden="true" />
          <span aria-hidden="true" className={`${styles.number} font-mono`}>
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-1.5 font-display text-2xl font-medium tracking-tight lg:mt-2">
            {step}
          </h3>
          <p className="mt-1.5 max-w-md text-balance text-base md:text-[15px] lg:text-base leading-6 text-[var(--text-secondary)] lg:mt-2">
            {description}
          </p>
        </li>
      ))}
    </ol>
  );
}
