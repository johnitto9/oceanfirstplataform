import clsx from 'clsx';
import Image from 'next/image';

export default function LogoSquare({ size }: { size?: 'sm' | undefined }) {
  const isSmall = size === 'sm';

  return (
    <div
      className={clsx(
        'flex flex-none items-center justify-center border border-sky-100 bg-white shadow-sm',
        {
          'h-[52px] w-[52px] rounded-2xl': !isSmall,
          'h-[38px] w-[38px] rounded-xl': isSmall
        }
      )}
    >
      <Image
        src="/ocean/logo-icon.png"
        alt="Ocean Golosinas logo"
        width={isSmall ? 26 : 36}
        height={isSmall ? 26 : 36}
        priority
      />
    </div>
  );
}
