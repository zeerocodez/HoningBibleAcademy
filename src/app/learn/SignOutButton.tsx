'use client';

import { signOut } from 'next-auth/react';
import styles from './layout.module.css';

export default function SignOutButton() {
  return (
    <button className={styles.signOutButton} onClick={() => signOut({ callbackUrl: '/' })}>
      Sign Out
    </button>
  );
}
