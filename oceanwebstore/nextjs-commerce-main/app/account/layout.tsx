import { OPVAuthProvider } from 'lib/opv/auth-context';
import { ReactNode } from 'react';

export default function AccountLayout({ children }: { children: ReactNode }) {
  return <OPVAuthProvider>{children}</OPVAuthProvider>;
}
