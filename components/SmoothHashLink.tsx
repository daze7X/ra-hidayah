'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode, MouseEvent } from 'react';

interface SmoothHashLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}

export default function SmoothHashLink({
  href,
  className,
  children,
  onClick,
}: SmoothHashLinkProps) {
  const pathname = usePathname();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    const hashIndex = href.indexOf('#');
    if (hashIndex !== -1) {
      const targetPath = href.slice(0, hashIndex) || pathname;
      const targetId = href.slice(hashIndex + 1);
      const isSamePage = targetPath === pathname || (targetPath === '/' && pathname === '/');

      if (isSamePage && targetId) {
        const element = document.getElementById(targetId);
        if (element) {
          e.preventDefault();
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          window.history.replaceState(null, '', `${pathname}#${targetId}`);
        }
      }
    }

    onClick?.();
  };

  return (
    <Link href={href} className={className} onClick={handleClick}>
      {children}
    </Link>
  );
}
