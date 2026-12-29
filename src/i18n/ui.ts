export const languages = { en: 'English', de: 'Deutsch' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export const REPO = 'https://github.com/rainerskater/ISCS_Updates';
export const DOWNLOAD = `${REPO}/releases/latest`;

export const ui = {
  en: {
    title: 'ISCS – Free Inline Speedskating Competition Software',
    description:
      'ISCS is free competition software for inline speedskating: race management, timing system integration, results and live scoring for organizers, clubs and federations.',
    nav: { features: 'Features', timing: 'Timing systems', events: 'Events', support: 'Support' },
    hero: {
      h1: 'Run inline speedskating competitions with confidence',
      lead: 'ISCS is free, standalone competition software for organizers, timekeepers, clubs and federations.',
      cta: 'Download ISCS',
      secondary: 'View documentation',
    },
    featuresTitle: 'Everything you need on race day',
    features: [
      ['Registration & start lists', 'Manage skaters, categories and heats and generate start lists quickly.'],
      ['Timing integration', 'Connect supported timing systems and import results automatically.'],
      ['Results & rankings', 'Publish official results, rankings and point scores in standard formats.'],
      ['Free to use', 'No license fees and no registration. Updates are published on GitHub.'],
    ],
    timingTitle: 'Supported timing systems',
    timingText: 'ISCS works with common timing hardware. The list of supported systems will be maintained here.',
    eventsTitle: 'Used at international events',
    eventsText: 'Reference events will be listed here.',
    supportTitle: 'Documentation & support',
    supportText: 'Find release notes, downloads and issue tracking on GitHub.',
    supportCta: 'Open GitHub',
    footer: 'ISCS – Inline Speedskating Competition Software',
    theme: 'Toggle dark mode',
    skip: 'Skip to content',
  },
  de: {
    title: 'ISCS – Kostenlose Wettkampfsoftware für Inline-Speedskating',
    description:
      'ISCS ist kostenlose Wettkampfsoftware für Inline-Speedskating: Wettkampfverwaltung, Zeitmessung, Ergebnisse und Live-Auswertung für Veranstalter, Vereine und Verbände.',
    nav: { features: 'Funktionen', timing: 'Zeitmessung', events: 'Veranstaltungen', support: 'Support' },
    hero: {
      h1: 'Inline-Speedskating-Wettkämpfe sicher durchführen',
      lead: 'ISCS ist eine kostenlose, eigenständige Wettkampfsoftware für Veranstalter, Zeitnehmer, Vereine und Verbände.',
      cta: 'ISCS herunterladen',
      secondary: 'Dokumentation ansehen',
    },
    featuresTitle: 'Alles, was Sie am Wettkampftag brauchen',
    features: [
      ['Meldungen & Startlisten', 'Läufer, Klassen und Läufe verwalten und Startlisten schnell erstellen.'],
      ['Zeitmessung-Anbindung', 'Unterstützte Zeitmesssysteme anbinden und Ergebnisse automatisch übernehmen.'],
      ['Ergebnisse & Wertungen', 'Offizielle Ergebnisse, Ranglisten und Punktwertungen in Standardformaten veröffentlichen.'],
      ['Kostenlos nutzbar', 'Keine Lizenzgebühren, keine Registrierung. Updates erscheinen auf GitHub.'],
    ],
    timingTitle: 'Unterstützte Zeitmesssysteme',
    timingText: 'ISCS arbeitet mit gängiger Zeitmesstechnik. Die Liste unterstützter Systeme wird hier gepflegt.',
    eventsTitle: 'Im Einsatz bei internationalen Veranstaltungen',
    eventsText: 'Referenzveranstaltungen werden hier aufgeführt.',
    supportTitle: 'Dokumentation & Support',
    supportText: 'Release Notes, Downloads und Fehlermeldungen finden Sie auf GitHub.',
    supportCta: 'GitHub öffnen',
    footer: 'ISCS – Inline Speedskating Competition Software',
    theme: 'Dunkelmodus umschalten',
    skip: 'Zum Inhalt springen',
  },
} as const;
