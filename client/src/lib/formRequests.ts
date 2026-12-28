import { links, type DiagnosisRequest } from './config';

// Uno por visita: si la persona corrige sus datos, el simulador actualiza el mismo registro.
const requestId = Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, '0')).join('');

/**
 * Guarda el formulario en la base del simulador; se ve en su panel, en "Datos de formulario".
 * Si falla, la persona igual puede elegir horario, y sus datos llegan con la reserva.
 */
export async function saveFormRequest(request: DiagnosisRequest): Promise<void> {
  if (!links.simulator) return;
  try {
    const response = await fetch(`${links.simulator.replace(/\/$/, '')}/api/form-requests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ requestId, ...request }),
      // Se termina de enviar aunque cierre la página.
      keepalive: true,
    });
    if (!response.ok) throw new Error(`El simulador respondió ${response.status}`);
  } catch (error) {
    console.error('No se pudo guardar el formulario:', error);
  }
}
