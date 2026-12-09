export const SITE_NAME = 'Grupolisman Integrados';
export const EMAIL = 'info@grupolismanintegrados.com';

export interface NavItem { href: string; label: string; children?: NavItem[] }

export const NAV: NavItem[] = [
  { href: '/', label: 'Inicio' },
  { href: '/nosotros/', label: '¿Quiénes somos?' },
  { href: '/rse/', label: 'RSE' },
  {
    href: '/transparencia/',
    label: 'Transparencia',
    children: [{ href: '/transparencia-e-informacion-organizativa/', label: 'Transparencia e información organizativa' }],
  },
  { href: '/publicaciones/', label: 'Publicaciones' },
  { href: '/contacto/', label: 'Contacto' },
];

export const SOCIAL = [
  { icon: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61552911394080' },
  { icon: 'whatsapp', label: 'Whatsapp', href: 'http://wa.me/34682330000' },
  { icon: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/grupolismanintegrados/' },
  { icon: 'linkedin', label: 'Linkedin', href: 'https://www.linkedin.com/company/lisman-integrados/' },
  { icon: 'envelope', label: 'Correo electrónico', href: `mailto:${EMAIL}` },
];
