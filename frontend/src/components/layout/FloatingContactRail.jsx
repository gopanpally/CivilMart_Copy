'use client';

import { Mail, Phone } from 'lucide-react';

function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19.05 4.94A9.86 9.86 0 0 0 12.03 2a9.94 9.94 0 0 0-8.62 14.9L2 22l5.24-1.37A9.94 9.94 0 0 0 12.03 22C17.54 22 22 17.56 22 12.06a9.86 9.86 0 0 0-2.95-7.12ZM12.03 20.33a8.28 8.28 0 0 1-4.22-1.16l-.3-.18-3.11.81.83-3.03-.2-.31a8.28 8.28 0 1 1 7 3.87Zm4.54-6.2c-.25-.13-1.47-.72-1.7-.8-.23-.08-.4-.12-.56.13-.17.25-.64.8-.78.96-.14.17-.29.19-.54.07-.25-.13-1.04-.38-1.98-1.22-.73-.65-1.22-1.45-1.36-1.7-.14-.25-.02-.38.1-.5.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.02 2.61.13.17 1.77 2.7 4.29 3.79.6.26 1.06.42 1.42.54.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.17-.48-.29Z" />
    </svg>
  );
}

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" />
    </svg>
  );
}

const contacts = [
  {
    href: 'tel:+919398589479',
    label: 'Call CivilMart',
    shortLabel: 'Call',
    icon: <Phone className="h-7 w-7 text-sky-500" />,
    mobileIcon: <Phone className="h-5 w-5 text-sky-500" />,
  },
  {
    href: 'https://wa.me/919398589479?text=Hey%20Sai%2C%20I%20am%20texting%20you%20regarding%20bulk%20order%20for%20my%20site.',
    label: 'WhatsApp CivilMart',
    shortLabel: 'WhatsApp',
    icon: <WhatsAppIcon className="h-7 w-7 text-green-500" />,
    mobileIcon: <WhatsAppIcon className="h-5 w-5 text-green-500" />,
  },
  {
    href: 'https://www.instagram.com',
    label: 'Instagram CivilMart',
    shortLabel: 'Instagram',
    icon: <InstagramIcon className="h-7 w-7 text-pink-500" />,
    mobileIcon: <InstagramIcon className="h-5 w-5 text-pink-500" />,
  },
  {
    href: 'mailto:gbheemreddy3@gmail.com',
    label: 'Email CivilMart',
    shortLabel: 'Email',
    icon: <Mail className="h-7 w-7 text-rose-500" />,
    mobileIcon: <Mail className="h-5 w-5 text-rose-500" />,
  },
];

export default function FloatingContactRail() {
  return (
    <>
      {/* Desktop: vertical rail on right side */}
      <div className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 md:block">
        <div className="flex flex-col gap-4 rounded-[2rem] bg-slate-100/85 p-3 shadow-xl backdrop-blur">
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith('http') ? '_blank' : undefined}
              rel={contact.href.startsWith('http') ? 'noreferrer' : undefined}
              aria-label={contact.label}
              title={contact.label}
              className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              {contact.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Mobile: bottom bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur md:hidden">
        <div className="flex items-center justify-around py-2">
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target={contact.href.startsWith('http') ? '_blank' : undefined}
              rel={contact.href.startsWith('http') ? 'noreferrer' : undefined}
              aria-label={contact.label}
              className="flex flex-col items-center gap-1 px-3 py-1"
            >
              {contact.mobileIcon}
              <span className="text-[10px] font-medium text-slate-500">{contact.shortLabel}</span>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
