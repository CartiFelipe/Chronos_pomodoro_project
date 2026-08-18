import styles from "./index.module.css";

type containerProps = {
  children: React.ReactNode;
};

export default function Container({ children }: containerProps) {
  return (
    <div className={styles.container}>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
