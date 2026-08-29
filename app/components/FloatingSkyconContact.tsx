import Image from "next/image";
import Link from "next/link";
import styles from "./FloatingSkyconContact.module.css";

export default function FloatingSkyconContact() {
  return (
    <Link
      href="/#contact"
      className={styles.contact}
      aria-label="Contact Skycon Infra"
    >
      <span className={styles.logo}>
        <Image
          src="/images/logo.png"
          alt="Skycon Infra"
          width={72}
          height={72}
          priority
        />
      </span>

      <span className={styles.name}>
        <strong>
          SKYCON <b>INFRA</b>
        </strong>
        <small>BUILDING · RESTORING · STRENGTHENING</small>
      </span>

      <span className={styles.arrow} aria-hidden="true">
        ↗
      </span>
    </Link>
  );
}
