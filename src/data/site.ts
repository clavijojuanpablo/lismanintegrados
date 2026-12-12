export const SITE_NAME = 'Grupolisman Integrados';
export const EMAIL = 'info@grupolismanintegrados.com';
/** Inbox that receives both web forms (contact and CV); EMAIL stays as the public contact address. */
export const FORMS_EMAIL = 'web@sgo.grupolisman.com';

export interface NavItem { href: string; label: string; children?: NavItem[] }

export const NAV: NavItem[] = [
  { href: '/', label: 'Inicio' },
  { href: '/nosotros/', label: '¿Quiénes somos?' },
  { href: '/rse/', label: 'RSE' },
  {
    // Groups both transparency pages; the parent link opens the first one.
    href: '/transparencia-e-informacion-organizativa/',
    label: 'Transparencia',
    children: [
      { href: '/transparencia-e-informacion-organizativa/', label: 'Información organizativa' },
      { href: '/transparencia/', label: 'Protección de datos y privacidad' },
    ],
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
