/**
 * Número para wa.me: solo dígitos. Los de 10 dígitos que empiezan por 809/829/849
 * se asumen de República Dominicana y llevan el 1 delante.
 */
export function waNumber(phone: string) {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 && /^8[024]9/.test(digits) ? `1${digits}` : digits;
}

export function waLink(phone: string, message?: string) {
  const n = waNumber(phone);
  if (!n) return null;
  return `https://wa.me/${n}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}
