import React, { useMemo } from 'react';

interface SupportEmailLinkProps {
  className?: string;
  subject?: string;
}

export const SupportEmailLink: React.FC<SupportEmailLinkProps> = ({
  className = 'text-sky-400 underline underline-offset-4 hover:text-sky-300',
  subject = 'NASGOD Forex Academy Support Inquiry',
}) => {
  const email = useMemo(() => {
    const user = 'support';
    const domain = ['nasgodforexacademy', 'page'].join('.');
    return `${user}@${domain}`;
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
  };

  return (
    <a
      href={`mailto:${email}`}
      onClick={handleClick}
      className={className}
      aria-label={`Email ${email}`}
    >
      {email}
    </a>
  );
};
