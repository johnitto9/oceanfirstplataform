import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage, Responsable } from '@/components/legal';
import { OCEAN } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Política de privacidad · Ocean',
  description: 'Cómo Ocean recopila, usa y protege los datos personales de clientes que nos contactan por el sitio, WhatsApp, Facebook e Instagram.',
  alternates: { canonical: '/privacidad' }
};

export default function Privacidad() {
  return (
    <LegalPage
      title="Política de privacidad"
      intro="Cómo tratamos los datos personales de quienes visitan este sitio o nos escriben por WhatsApp, Facebook, Messenger o Instagram."
    >
      <h2>1. Quién es responsable de tus datos</h2>
      <p>El responsable del tratamiento de los datos personales es:</p>
      <Responsable />
      <p>
        Esta política se rige por la Ley 25.326 de Protección de los Datos Personales de la República Argentina y su normativa
        complementaria.
      </p>

      <h2>2. Qué datos recopilamos</h2>
      <h3>Datos que nos das cuando nos contactás</h3>
      <ul>
        <li>Nombre y apellido, y el nombre de tu comercio si nos lo indicás.</li>
        <li>Número de teléfono y nombre de perfil de WhatsApp, Facebook, Messenger o Instagram.</li>
        <li>El contenido de tus mensajes: consultas, pedidos, productos, cantidades, notas y archivos que nos envíes.</li>
        <li>Email, domicilio o datos de facturación, solo si nos los das para concretar una compra.</li>
      </ul>
      <h3>Datos que se generan al usar el sitio</h3>
      <ul>
        <li>
          <strong>Lista de pedido:</strong> los productos que agregás a &ldquo;Mi pedido&rdquo; se guardan únicamente en tu navegador
          (almacenamiento local). No llegan a nosotros hasta que vos mismo los enviás por WhatsApp.
        </li>
        <li>
          <strong>Datos técnicos:</strong> como cualquier sitio web, el servidor que lo aloja registra datos técnicos básicos (dirección
          IP, tipo de navegador, fecha y hora de acceso) por razones de seguridad y funcionamiento.
        </li>
        <li>
          <strong>Mapa:</strong> la sección &ldquo;Visitanos&rdquo; muestra un mapa de Google Maps. Al cargarlo, Google puede recibir datos
          técnicos de tu navegador según su propia política de privacidad.
        </li>
      </ul>
      <p>No usamos cookies de publicidad ni vendemos tus datos.</p>

      <h2>3. Para qué usamos tus datos</h2>
      <ul>
        <li>Responder tus consultas y enviarte precios y disponibilidad de productos.</li>
        <li>Tomar, preparar y coordinar el retiro o la entrega de tus pedidos, y ofrecerte reemplazos si algo no está en stock.</li>
        <li>Emitir comprobantes y cumplir con nuestras obligaciones legales, contables e impositivas.</li>
        <li>Enviarte avisos sobre tus pedidos (por ejemplo, confirmaciones o cambios de horario).</li>
        <li>
          Enviarte novedades, listas de precios u ofertas <strong>solo si nos diste tu consentimiento</strong>. Podés darte de baja en
          cualquier momento respondiendo &ldquo;BAJA&rdquo; o pidiéndonoslo por cualquier canal.
        </li>
      </ul>
      <p>
        La base para tratar tus datos es tu consentimiento al contactarnos y la necesidad de gestionar la relación comercial que nos
        pedís, además de las obligaciones legales que nos corresponden.
      </p>

      <h2>4. WhatsApp, Facebook, Instagram y mensajes automatizados</h2>
      <p>
        Para atenderte usamos productos de Meta Platforms, Inc.: WhatsApp Business (incluida la plataforma de WhatsApp Business /
        Cloud API), Facebook, Messenger e Instagram, y las herramientas de gestión de Meta Business. Cuando nos escribís por esos
        canales:
      </p>
      <ul>
        <li>Meta procesa los mensajes según sus propios términos y políticas de privacidad, que podés consultar en sus sitios.</li>
        <li>
          Podemos usar <strong>respuestas automáticas y asistentes automatizados</strong> (por ejemplo, para enviarte el catálogo,
          confirmar la recepción de un pedido o responder preguntas frecuentes). Siempre podés pedir hablar con una persona.
        </li>
        <li>
          Solo usamos la información de esos canales para atender tu consulta o pedido. No la usamos para fines distintos de los
          descritos en esta política ni la compartimos con terceros para publicidad.
        </li>
      </ul>

      <h2>5. Con quién compartimos tus datos</h2>
      <p>No vendemos, alquilamos ni cedemos tus datos personales. Solo los compartimos con:</p>
      <ul>
        <li>Proveedores que nos prestan servicios necesarios para operar: Meta (mensajería), el proveedor de hosting del sitio y, si corresponde, servicios de pago o logística.</li>
        <li>Autoridades públicas, cuando una ley o una orden judicial nos obligue.</li>
      </ul>
      <p>
        Algunos de estos proveedores pueden almacenar datos fuera de la Argentina. En esos casos procuramos que ofrezcan niveles de
        protección adecuados.
      </p>

      <h2>6. Cuánto tiempo guardamos tus datos</h2>
      <p>
        Conservamos los datos mientras dure nuestra relación comercial y hasta <strong>2 años desde tu último contacto</strong>. Después
        los eliminamos o los anonimizamos. Los datos que la ley nos obliga a conservar (por ejemplo, los comprobantes fiscales) se
        guardan durante los plazos legales correspondientes.
      </p>

      <h2>7. Tus derechos</h2>
      <p>Como titular de los datos, podés:</p>
      <ul>
        <li>
          <strong>Acceder</strong> a tus datos en forma gratuita, a intervalos no inferiores a seis meses, salvo que acredites un interés
          legítimo (art. 14 de la Ley 25.326). Respondemos dentro de los 10 días corridos.
        </li>
        <li>
          <strong>Rectificar, actualizar o suprimir</strong> tus datos (art. 16). Lo hacemos dentro de los 5 días hábiles de recibida tu
          solicitud.
        </li>
        <li>Retirar tu consentimiento para recibir mensajes promocionales en cualquier momento.</li>
      </ul>
      <p>
        Para ejercerlos, escribinos a <a href={`mailto:${OCEAN.email}`}>{OCEAN.email}</a> o seguí los pasos de nuestra página de{' '}
        <Link href="/eliminacion-de-datos">eliminación de datos</Link>.
      </p>
      <p className="callout">
        La AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de
        atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas
        vigentes en materia de protección de datos personales.
      </p>

      <h2>8. Seguridad</h2>
      <p>
        Aplicamos medidas técnicas y organizativas razonables para proteger tus datos contra accesos no autorizados, pérdida o
        alteración. El acceso a las conversaciones y a los datos de clientes está limitado a las personas de Ocean que los necesitan para
        atenderte.
      </p>

      <h2>9. Menores de edad</h2>
      <p>
        Nuestros servicios de venta están dirigidos a comercios y a personas mayores de 18 años. No recopilamos a sabiendas datos de
        menores. Si creés que un menor nos envió sus datos, escribinos y los eliminamos.
      </p>

      <h2>10. Cambios en esta política</h2>
      <p>
        Podemos actualizar esta política. La versión vigente es siempre la publicada en{' '}
        <a href={`${OCEAN.site}/privacidad`}>{OCEAN.site.replace('https://', '')}/privacidad</a>, con su fecha de última actualización.
        Si el cambio es importante, lo vamos a avisar en el sitio.
      </p>

      <h2>11. Contacto</h2>
      <p>
        Por cualquier consulta sobre tus datos, escribinos a <a href={`mailto:${OCEAN.email}`}>{OCEAN.email}</a> o acercate a{' '}
        {OCEAN.address}, Bahía Blanca.
      </p>
    </LegalPage>
  );
}
