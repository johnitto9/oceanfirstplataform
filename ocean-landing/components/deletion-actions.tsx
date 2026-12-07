'use client';

import { useState } from 'react';
import { OCEAN } from '@/lib/data';
import { useOrder, waLink } from './order-context';

const MSG = 'ELIMINAR MIS DATOS\n\nHola Ocean, quiero que eliminen todos mis datos personales asociados a este número.\nNombre: ';

export function DeletionActions() {
  const { clear } = useOrder();
  const [done, setDone] = useState(false);
  const mail = `mailto:${OCEAN.email}?subject=${encodeURIComponent('Eliminar mis datos')}&body=${encodeURIComponent(
    'Hola Ocean, quiero que eliminen todos mis datos personales.\n\nNombre:\nTeléfono de WhatsApp o usuario de Facebook/Instagram con el que les escribí:\n'
  )}`;

  return (
    <div className="not-prose my-8 grid gap-3 sm:grid-cols-3">
      <a href={waLink(MSG)} target="_blank" rel="noopener" className="btn rounded-2xl bg-[#25d366] p-5 font-bold text-ink no-underline transition hover:brightness-105">
        <span className="block text-xs font-extrabold uppercase tracking-wider opacity-70">Opción 1</span>
        Pedirlo por WhatsApp
      </a>
      <a href={mail} className="btn rounded-2xl bg-blue p-5 font-bold text-white no-underline transition hover:bg-blue-deep">
        <span className="block text-xs font-extrabold uppercase tracking-wider opacity-70">Opción 2</span>
        Pedirlo por email
      </a>
      <button
        onClick={() => {
          clear();
          try {
            localStorage.removeItem('ocean-pedido');
          } catch {}
          setDone(true);
        }}
        className="rounded-2xl bg-sun p-5 text-left font-bold text-ink transition hover:brightness-105"
      >
        <span className="block text-xs font-extrabold uppercase tracking-wider opacity-70">En este navegador</span>
        {done ? '✓ Datos locales borrados' : 'Borrar mi lista guardada'}
      </button>
    </div>
  );
}
