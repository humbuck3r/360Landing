/** Los links a otros sitios se abren en una pestaña nueva; los internos (#comprar) no. */
export function externalProps(href: string) {
  return href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {};
}
