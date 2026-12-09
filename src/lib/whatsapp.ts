import { siteConfig } from '../config'

export function createWhatsAppUrl(message: string) {
  const number = siteConfig.whatsappNumber.replace(/\D/g, '')
  const text = encodeURIComponent(message)
  return number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`
}
