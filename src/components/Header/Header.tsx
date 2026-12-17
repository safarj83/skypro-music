'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import styles from './Header.module.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className={styles.main__nav}>
      <div className={styles.nav__logo}>
        <Image
          width={227}
          height={34}
          className={styles.logo__image}
          src="/img/logo.png"
          alt="Skypro.Music"
        />
      </div>

      <button
        type="button"
        className={styles.nav__burger}
        onClick={() => setIsMenuOpen((prev) => !prev)}
        aria-label="Открыть или закрыть меню"
        aria-expanded={isMenuOpen}
      >
        <span className={styles.burger__line} />
        <span className={styles.burger__line} />
        <span className={styles.burger__line} />
      </button>

      {isMenuOpen && (
        <div className={styles.nav__menu}>
          <ul className={styles.menu__list}>
            <li className={styles.menu__item}>
              <Link href="/" className={styles.menu__link}>
                Главное
              </Link>
            </li>
            <li className={styles.menu__item}>
              <Link href="#" className={styles.menu__link}>
                Мои треки
              </Link>
            </li>
            <li className={styles.menu__item}>
              <Link href="/auth" className={styles.menu__link}>
                Войти
              </Link>
            </li>
          </ul>

          <button
            type="button"
            className={styles.theme__toggle}
            aria-label="Сменить тему"
          >
            <svg
              className={styles.theme__icon}
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      )}
    </nav>
  );
}
