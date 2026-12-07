import type { Metadata } from 'next';
import Link from 'next/link';
import { DeletionActions } from '@/components/deletion-actions';
import { LegalPage } from '@/components/legal';
import { OCEAN } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Eliminación de datos · Ocean',
  description: 'Instrucciones para solicitar la eliminación de tus datos personales de Ocean, incluidos los obtenidos por WhatsApp, Facebook e Instagram.',
  alternates: { canonical: '/eliminacion-de-datos' }
};

export default function EliminacionDeDatos() {
  return (
    <LegalPage
      title="Eliminación de datos"
      intro="Podés pedirnos en cualquier momento que borremos tus datos personales, incluidos los que recibimos por WhatsApp, Facebook, Messenger o Instagram."
    >
      <h2>Cómo pedir la eliminación</h2>
      <p>Elegí la opción que te quede más cómoda:</p>
      <DeletionActions />
      <ol>
        <li>
          <strong>Por WhatsApp:</strong> escribinos desde el número con el que te comunicaste el mensaje{' '}
          <strong>&ldquo;ELIMINAR MIS DATOS&rdquo;</strong>.
        </li>
        <li>
          <strong>Por email:</strong> escribí a <a href={`mailto:${OCEAN.email}`}>{OCEAN.email}</a> con el asunto &ldquo;Eliminar mis
          datos&rdquo;, indicando tu nombre y el teléfono o usuario de Facebook/Instagram con el que nos contactaste.
        </li>
        <li>
          <strong>Por Facebook, Messenger o Instagram:</strong> mandanos un mensaje privado a{' '}
          <a href={OCEAN.facebook} target="_blank" rel="noopener">
            facebook.com/oceangolosinas
          </a>{' '}
          con el texto &ldquo;ELIMINAR MIS DATOS&rdquo;.
        </li>
        <li>
          <strong>En persona:</strong> en {OCEAN.address}, Bahía Blanca, en horario de atención.
        </li>
      </ol>

      <h2>Qué pasa después</h2>
      <ul>
        <li>Te confirmamos que recibimos la solicitud. Si hace falta, te pedimos un dato mínimo para verificar que sos el titular.</li>
        <li>
          Eliminamos tus datos <strong>dentro de los 5 días hábiles</strong> de recibida la solicitud, como establece el artículo 16 de
          la Ley 25.326.
        </li>
        <li>Al terminar, te avisamos por el mismo canal que usaste.</li>
      </ul>

      <h2>Qué datos se eliminan</h2>
      <ul>
        <li>Nombre, teléfono, nombre de comercio, email y domicilio que nos hayas dado.</li>
        <li>Historial de conversaciones y pedidos guardados en nuestros sistemas y herramientas de atención.</li>
        <li>Tu inclusión en listas de difusión o envíos de novedades.</li>
      </ul>
      <p>
        <strong>Excepción:</strong> los datos que la ley nos obliga a conservar (por ejemplo, los comprobantes fiscales de compras ya
        realizadas) se guardan solo durante el plazo legal y no se usan para ningún otro fin.
      </p>

      <h2>Datos guardados en tu navegador</h2>
      <p>
        La lista de &ldquo;Mi pedido&rdquo; se guarda solo en tu dispositivo, no en nuestros servidores. Podés borrarla con el botón
        &ldquo;Borrar mi lista guardada&rdquo; de arriba o borrando los datos del sitio desde la configuración de tu navegador.
      </p>

      <h2>Datos que tiene Meta</h2>
      <p>
        Eliminar tus datos de Ocean no borra la información que guardan WhatsApp, Facebook o Instagram en tus propias cuentas. Para eso
        podés usar las opciones de privacidad de cada aplicación (por ejemplo, borrar el chat o eliminar tu actividad en la
        configuración de la cuenta).
      </p>

      <p>
        Para más información, consultá nuestra <Link href="/privacidad">Política de privacidad</Link>.
      </p>
    </LegalPage>
  );
}
