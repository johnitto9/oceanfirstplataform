import type { Metadata } from 'next';
import Link from 'next/link';
import { LegalPage, Responsable } from '@/components/legal';
import { OCEAN } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Términos y condiciones · Ocean',
  description: 'Condiciones de uso del sitio de Ocean y de los pedidos realizados por WhatsApp y redes sociales.',
  alternates: { canonical: '/terminos' }
};

export default function Terminos() {
  return (
    <LegalPage
      title="Términos y condiciones"
      intro="Las reglas para usar este sitio y para hacer pedidos a Ocean por WhatsApp, Facebook, Messenger o Instagram."
    >
      <h2>1. Quiénes somos</h2>
      <p>
        Este sitio y los canales de atención asociados son operados por:
      </p>
      <Responsable />
      <p>Al usar el sitio o enviarnos un pedido, aceptás estos términos. Si no estás de acuerdo, te pedimos que no los uses.</p>

      <h2>2. Qué es este sitio</h2>
      <p>
        El sitio es un <strong>catálogo informativo</strong> de los productos que comercializamos. No es una tienda online: no se
        realizan pagos ni se concretan compras a través de él. La herramienta &ldquo;Mi pedido&rdquo; solo te ayuda a armar una lista
        y enviárnosla por WhatsApp.
      </p>

      <h2>3. Cómo funcionan los pedidos</h2>
      <ol>
        <li>Armás tu lista en el sitio o nos escribís directamente por WhatsApp, Facebook, Messenger o Instagram.</li>
        <li>Te respondemos con precios, disponibilidad y, si algo falta, posibles reemplazos.</li>
        <li>
          <strong>El pedido queda confirmado solo cuando nosotros lo confirmamos expresamente</strong> y vos aceptás precio y
          condiciones. Enviar una lista no genera por sí solo una obligación de compra ni de venta.
        </li>
        <li>Coordinamos el pago y el retiro en {OCEAN.address}, Bahía Blanca, u otra modalidad que acordemos.</li>
      </ol>

      <h2>4. Precios, stock y productos</h2>
      <ul>
        <li>Los precios no se publican en el sitio; se informan al consultar y pueden variar según cantidad, presentación y fecha.</li>
        <li>Toda la mercadería está sujeta a disponibilidad de stock al momento de la confirmación.</li>
        <li>Solo enviamos reemplazos si los aceptás previamente.</li>
        <li>
          Las imágenes son ilustrativas: los envases, presentaciones y contenidos pueden variar según lo que entregue cada
          fabricante.
        </li>
        <li>
          Para compras mayoristas podemos establecer mínimos de compra o condiciones por bulto, que te informamos al cotizar.
        </li>
      </ul>

      <h2>5. Mensajes automatizados</h2>
      <p>
        Podemos usar respuestas automáticas y asistentes automatizados para agilizar la atención (por ejemplo, para enviar el catálogo
        o confirmar que recibimos tu pedido). La información que brinde un mensaje automático es orientativa: los precios y la
        confirmación final de cada pedido los da una persona de Ocean. Podés pedir atención humana en cualquier momento.
      </p>

      <h2>6. Uso correcto de los canales</h2>
      <p>Te pedimos que no uses el sitio ni nuestros canales para:</p>
      <ul>
        <li>Enviar contenido ilegal, ofensivo, spam o mensajes masivos no solicitados.</li>
        <li>Intentar acceder sin autorización a sistemas, cuentas o datos de terceros.</li>
        <li>Hacerte pasar por otra persona o comercio.</li>
      </ul>
      <p>Podemos dejar de atender por estos canales a quien incumpla estas reglas.</p>

      <h2>7. Marcas y contenido</h2>
      <p>
        Las marcas, logos y fotos de productos de terceros (por ejemplo, Felfort, Arcor, Coca-Cola y otras) pertenecen a sus
        respectivos titulares y se muestran solo para identificar los productos que comercializamos. No implican patrocinio ni
        relación oficial con esas empresas. El resto del contenido del sitio pertenece a Ocean.
      </p>

      <h2>8. Derechos del consumidor</h2>
      <p>
        Si comprás como consumidor final, tenés todos los derechos que te otorga la Ley 24.240 de Defensa del Consumidor, que
        estos términos no limitan. Para reclamos podés escribirnos a <a href={`mailto:${OCEAN.email}`}>{OCEAN.email}</a>.
      </p>

      <h2>9. Responsabilidad</h2>
      <p>
        Hacemos lo posible para que la información del sitio sea correcta y esté actualizada, pero puede contener errores u
        omisiones. No somos responsables por interrupciones del sitio o de servicios de terceros (como WhatsApp o Facebook), en la
        medida en que lo permita la ley.
      </p>

      <h2>10. Privacidad</h2>
      <p>
        El tratamiento de tus datos personales se rige por nuestra <Link href="/privacidad">Política de privacidad</Link>. Podés
        pedir la eliminación de tus datos siguiendo los pasos de <Link href="/eliminacion-de-datos">esta página</Link>.
      </p>

      <h2>11. Cambios</h2>
      <p>
        Podemos modificar estos términos. La versión vigente es la publicada en este sitio, con su fecha de última actualización.
      </p>

      <h2>12. Ley aplicable y jurisdicción</h2>
      <p>
        Estos términos se rigen por las leyes de la República Argentina. Ante cualquier controversia son competentes los tribunales
        ordinarios de la ciudad de Bahía Blanca, provincia de Buenos Aires, sin perjuicio de los derechos que la ley otorga a los
        consumidores para elegir la jurisdicción de su domicilio.
      </p>
    </LegalPage>
  );
}
