import clsx from 'clsx';
import Image from 'next/image';

export default function LogoSquare({ size }: { size?: 'sm' | undefined }) {
  const isSmall = size === 'sm';

  return (
    <div
      className={clsx(
        'relative flex flex-none items-center justify-center overflow-hidden bg-white shadow-md ring-2 ring-white/90',
        {
          'h-[52px] w-[52px] rounded-2xl': !isSmall,
          'h-[38px] w-[38px] rounded-xl': isSmall
        }
      )}
    >
      <Image
        src="/ocean/delilogo1.webp"
        alt="Delify"
        fill
        sizes="52px"
        className="object-cover"
        priority
      />
    </div>
  );
}
