import type { Locale } from './types'

export const dictionary = {
  en: {
    products: 'Products', projects: 'Projects', materials: 'Materials', about: 'About', contact: 'Contact',
    search: 'Search', menu: 'Menu', close: 'Close', inquiry: 'Request details', filters: 'Filters', apply: 'Apply filters', applyShort: 'Apply',
    clear: 'Clear all', price: 'Price', category: 'Category', material: 'Material', color: 'Color', collection: 'Collection', upTo: 'Up to', results: 'results',
    next: 'Next', previous: 'Previous', name: 'Name', email: 'Email', country: 'Country', continue: 'Continue',
    submit: 'Request consultation', back: 'Back', privacy: 'I agree to the Privacy Policy.', sending: 'Sending',
    success: 'Your personal consultation request has been received.', newsletter: 'Join the newsletter', subscribe: 'Subscribe',
    noResults: 'No results match your selection.', reset: 'Reset filters', viewProduct: 'View product', selected: 'Selected',
    skipToContent: 'Skip to content', primaryNavigation: 'Primary navigation', mobileNavigation: 'Mobile navigation', footerNavigation: 'Footer navigation', catalogPagination: 'Catalog pagination',
  },
  de: {
    collection: 'Kollektion', upTo: 'Bis',
    products: 'Produkte', projects: 'Projekte', materials: 'Materialien', about: 'Über uns', contact: 'Kontakt',
    search: 'Suche', menu: 'Menü', close: 'Schließen', inquiry: 'Details anfragen', filters: 'Filter', apply: 'Filter anwenden', applyShort: 'Anwenden',
    clear: 'Alle löschen', price: 'Preis', category: 'Kategorie', material: 'Material', color: 'Farbe', results: 'Ergebnisse',
    next: 'Weiter', previous: 'Zurück', name: 'Name', email: 'E-Mail', country: 'Land', continue: 'Weiter',
    submit: 'Beratung anfragen', back: 'Zurück', privacy: 'Ich stimme der Datenschutzerklärung zu.', sending: 'Wird gesendet',
    success: 'Ihre Anfrage für eine persönliche Beratung ist eingegangen.', newsletter: 'Newsletter abonnieren', subscribe: 'Abonnieren',
    noResults: 'Keine Ergebnisse entsprechen Ihrer Auswahl.', reset: 'Filter zurücksetzen', viewProduct: 'Produkt ansehen', selected: 'Ausgewählt',
    skipToContent: 'Zum Inhalt springen', primaryNavigation: 'Hauptnavigation', mobileNavigation: 'Mobile Navigation', footerNavigation: 'Footer-Navigation', catalogPagination: 'Katalogseiten',
  },
} as const

export type TranslationKey = keyof typeof dictionary.en

const germanUi: Record<TranslationKey, string> = {
  applyShort: 'Anwenden',
  products: 'Produkte', projects: 'Projekte', materials: 'Materialien', about: 'Über uns', contact: 'Kontakt', search: 'Suche', menu: 'Menü', close: 'Schließen', inquiry: 'Details anfragen', filters: 'Filter', apply: 'Filter anwenden', clear: 'Alle löschen', price: 'Preis', category: 'Kategorie', collection: 'Kollektion', upTo: 'Bis zu', material: 'Material', color: 'Farbe', results: 'Ergebnisse', next: 'Weiter', previous: 'Zurück', name: 'Name', email: 'E-Mail', country: 'Land', continue: 'Weiter', submit: 'Beratung anfragen', back: 'Zurück', privacy: 'Ich stimme der Datenschutzerklärung zu.', sending: 'Wird gesendet', success: 'Ihre Anfrage für eine persönliche Beratung ist eingegangen.', newsletter: 'Newsletter abonnieren', subscribe: 'Abonnieren', noResults: 'Keine Ergebnisse entsprechen Ihrer Auswahl.', reset: 'Filter zurücksetzen', viewProduct: 'Produkt ansehen', selected: 'Ausgewählt', skipToContent: 'Zum Inhalt springen', primaryNavigation: 'Hauptnavigation', mobileNavigation: 'Mobile Navigation', footerNavigation: 'Footer-Navigation', catalogPagination: 'Katalogseiten',
}

export function translateKey(locale: Locale, key: TranslationKey) {
  return locale === 'de' ? germanUi[key] : dictionary.en[key]
}

// Only copy written by the site is translated here. Data names are deliberately
// never passed through this function, so product/project/material names stay intact.
const germanText: Record<string, string> = {
  'New collection 2026': 'Neue Kollektion 2026', 'Objects that make': 'Objekte, die', 'room for living.': 'Raum zum Leben schaffen.',
  'Furniture with clear purpose, tactile materials and enduring comfort.': 'Möbel mit klarer Funktion, sinnlichen Materialien und dauerhaftem Komfort.',
  'FORME is a Berlin furniture studio focused on the relationship between objects, rooms and the people who inhabit them.': 'FORME ist ein Berliner Möbelstudio, das sich auf die Beziehung zwischen Objekten, Räumen und ihren Bewohnern konzentriert.',
  'Explore the collection': 'Kollektion entdecken', 'Our approach': 'Unser Ansatz', 'Made for the everyday.': 'Für jeden Tag gemacht.',
  'View all products': 'Alle Produkte ansehen', 'The Contour collection': 'Die Kontur-Kollektion', 'Soft forms.': 'Weiche Formen.',
  'Exact construction.': 'Präzise Konstruktion.', 'Discover Contour': 'Kontur entdecken', 'Materials you can feel before you see.': 'Materialien, die man fühlt, bevor man sie sieht.',
  'Explore materials': 'Materialien entdecken', 'View the project': 'Projekt ansehen', 'Living room': 'Wohnzimmer',
  'Choose with confidence.': 'Mit Sicherheit wählen.', 'Living room furniture': 'Wohnraummöbel',
  'Our team can help with dimensions, materials and combinations for your room.': 'Unser Team berät Sie zu Maßen, Materialien und Kombinationen für Ihren Raum.',
  'Considered pieces for sitting, gathering and slowing down.': 'Durchdachte Möbel zum Sitzen, Zusammenkommen und Innehalten.',
  'Natural surfaces are selected for their character, durability and the way they change with time.': 'Natürliche Oberflächen werden nach ihrem Charakter, ihrer Haltbarkeit und ihrer Veränderung mit der Zeit ausgewählt.',
  'A quiet framework for daily life.': 'Ein ruhiger Rahmen für den Alltag.',
  'Residential projects shaped by material, proportion and the rhythms of everyday life.': 'Wohnprojekte, geprägt von Material, Proportion und dem Rhythmus des Alltags.',
  'Soft geometries inside a restored modernist apartment.': 'Sanfte Geometrien in einer restaurierten modernistischen Wohnung.',
  'A coastal home shaped by diffused northern light.': 'Ein Küstenhaus geprägt vom diffusen Licht des Nordens.',
  'Warm timber and stone arranged around an internal garden.': 'Warmes Holz und Stein rund um einen innenliegenden Garten.',
  'We provide care guidance, replacement upholstery and refinishing support so each piece can remain in use for years.': 'Wir bieten Pflegeberatung, Ersatzbezüge und Aufarbeitung, damit jedes Möbelstück über Jahre genutzt werden kann.',
  'A low modular sofa built around generous proportions and a precise timber frame.': 'Ein niedriges modulares Sofa mit großzügigen Proportionen und präzisem Holzrahmen.',
  'A composed three-seat sofa with softly pitched arms and a resilient natural fill.': 'Ein ausgewogenes Dreisitzersofa mit sanft geneigten Armlehnen und widerstandsfähiger Naturfüllung.',
  'An open daybed balancing solid oak rails with a quiet upholstered plane.': 'Eine offene Liege, die massive Eichenleisten mit einer ruhigen Polsterfläche verbindet.',
  'A compact lounge chair with a continuous seat and finely drawn steel base.': 'Ein kompakter Loungesessel mit durchgehender Sitzfläche und fein gezeichneter Stahlbasis.',
  'A sculptural armchair with a curved timber shell and tailored upholstery.': 'Ein skulpturaler Sessel mit geschwungener Holzschale und präziser Polsterung.',
  'A relaxed low chair shaped for reading, conversation and long afternoons.': 'Ein entspannter niedriger Sessel zum Lesen, für Gespräche und lange Nachmittage.',
  'A slim stone plane held by a recessed steel structure.': 'Eine schlanke Steinplatte auf einer zurückgesetzten Stahlstruktur.',
  'A folded steel side table reduced to a single continuous gesture.': 'Ein auf eine einzige durchgehende Geste reduzierter Beistelltisch aus gefaltetem Stahl.',
  'A long, grounded table pairing dark walnut with honed stone.': 'Ein langer, geerdeter Tisch aus dunklem Nussbaum und geschliffenem Stein.',
  'An indirect floor light with a slender stem and softly diffused glass.': 'Eine indirekte Stehleuchte mit schlankem Stab und sanft diffusem Glas.',
  'A dense wool throw woven with a subtle tonal edge.': 'Eine dichte Wolldecke mit dezentem farblichem Rand.',
  'A carved stone object with a shallow asymmetric hollow.': 'Ein geschnitztes Steinobjekt mit einer flachen asymmetrischen Vertiefung.',
  'A restrained interior where pale oak, brushed steel and wool create a calm framework for daily life. Furniture is placed to preserve long views through the apartment.': 'Ein zurückhaltendes Interieur, in dem helle Eiche, gebürsteter Stahl und Wolle einen ruhigen Rahmen für den Alltag schaffen. Die Möbel bewahren die langen Sichtachsen durch die Wohnung.',
  'Low furniture and tactile textiles temper the concrete shell. The living room opens toward the water while maintaining distinct spaces for conversation and rest.': 'Niedrige Möbel und haptische Textilien mildern die Betonschale. Das Wohnzimmer öffnet sich zum Wasser und bewahrt zugleich eigene Bereiche für Gespräch und Ruhe.',
  'The project uses a compact palette of walnut, leather and stone. Each object is positioned as part of a quiet sequence between interior rooms and the courtyard.': 'Das Projekt nutzt eine kompakte Palette aus Nussbaum, Leder und Stein. Jedes Objekt ist Teil einer ruhigen Abfolge zwischen den Innenräumen und dem Innenhof.',
  'Brushed, open-grain finish with a low-sheen protective oil.': 'Gebürstete, offenporige Oberfläche mit schützendem Öl und sanftem Glanz.',
  'Deep tonal variation selected for structural furniture.': 'Tiefe tonale Variation, ausgewählt für tragende Möbel.',
  'Dense European wool with a soft, dry handle.': 'Dichte europäische Wolle mit weichem, trockenem Griff.',
  'Textural upholstery woven for durability and depth.': 'Strukturierter Bezugsstoff, für Haltbarkeit und Tiefe gewebt.',
  'Full-grain hide that develops a natural patina over time.': 'Vollnarbiges Leder, das mit der Zeit eine natürliche Patina entwickelt.',
  'Fine-textured deep forest coating with a durable matte finish.': 'Feinstrukturierte, tiefgrüne Beschichtung mit robuster matter Oberfläche.',
  'Filled and honed stone selected for quiet tonal movement.': 'Gefüllter und geschliffener Stein mit ruhiger tonaler Bewegung.',
  'Fine-grain volcanic stone with a softly brushed surface.': 'Feinkörniger Vulkangestein mit sanft gebürsteter Oberfläche.',
  'About FORME': 'Über FORME', 'Contact and showroom': 'Kontakt und Showroom', 'Project': 'Projekt', Page: 'Seite',
  'Search products, projects, materials': 'Produkte, Projekte, Materialien suchen', 'Try a product, collection, designer or material.': 'Versuchen Sie ein Produkt, eine Kollektion, einen Designer oder ein Material.',
  'Furniture for rooms that are lived in.': 'Möbel für Räume, in denen gelebt wird.', 'Considered furniture, designed in Berlin.': 'Durchdachte Möbel, entworfen in Berlin.',
  'Thank you. Please check your inbox.': 'Vielen Dank. Bitte prüfen Sie Ihren Posteingang.', 'Email address': 'E-Mail-Adresse', Privacy: 'Datenschutz', Terms: 'Bedingungen', 'Demo concept': 'Demo-Konzept',
  'Skip to content': 'Zum Inhalt springen', 'Primary navigation': 'Hauptnavigation', 'Mobile navigation': 'Mobile Navigation', 'Footer navigation': 'Footer-Navigation',
  'Berlin studio': 'Berliner Studio', 'Useful objects.': 'Nützliche Objekte.', 'Lasting presence.': 'Bleibende Präsenz.',
  'FORME is an independent furniture studio based in Berlin. We design clear, adaptable pieces for contemporary homes.': 'FORME ist ein unabhängiges Möbelstudio in Berlin. Wir entwerfen klare, anpassungsfähige Möbel für zeitgenössische Wohnräume.',
  'We begin with the room, not the object.': 'Wir beginnen mit dem Raum, nicht mit dem Objekt.', 'Proportion, movement and daily habits guide every design. The result is furniture that feels distinct without asking for constant attention.': 'Proportion, Bewegung und tägliche Gewohnheiten leiten jedes Design. So entsteht Möbel, das eigenständig wirkt, ohne ständige Aufmerksamkeit zu verlangen.',
  Purpose: 'Funktion', 'Every detail should improve how a piece is used, maintained or understood.': 'Jedes Detail soll verbessern, wie ein Möbel genutzt, gepflegt oder verstanden wird.',
  'We choose honest surfaces that age with character and can be renewed.': 'Wir wählen ehrliche Oberflächen, die charaktervoll altern und erneuert werden können.',
  Continuity: 'Beständigkeit', 'Components are designed for repair, replacement and long service.': 'Komponenten werden für Reparatur, Austausch und lange Nutzung entworfen.',
  'Designed through conversation.': 'Entworfen im Dialog.', 'Our small team works with furniture makers, textile mills and stone specialists across Europe. Close collaboration keeps decisions clear from first sketch to final piece.': 'Unser kleines Team arbeitet mit Möbelmanufakturen, Textilwebereien und Steinspezialisten in ganz Europa. Enge Zusammenarbeit hält Entscheidungen vom ersten Entwurf bis zum fertigen Möbel klar.',
  'Visit the studio': 'Studio besuchen', 'A good object should become more familiar, not less interesting.': 'Ein gutes Objekt sollte vertrauter werden, nicht weniger interessant.', 'FORME design principle': 'FORME-Designprinzip',
  'Let us help you choose.': 'Wir helfen Ihnen bei der Auswahl.', 'Tell us what you are considering. We can advise on size, finish, availability and delivery across Europe.': 'Erzählen Sie uns, was Sie in Betracht ziehen. Wir beraten Sie zu Größe, Oberfläche, Verfügbarkeit und Lieferung in ganz Europa.',
  'Berlin showroom': 'Berliner Showroom', 'Saturday by appointment': 'Samstag nach Vereinbarung', 'These contact details are fictional and used for this demonstration website.': 'Diese Kontaktdaten sind fiktiv und werden für diese Demo-Website verwendet.',
  'Your message has been received.': 'Ihre Nachricht ist eingegangen.', 'Our team will contact you to arrange a personal consultation.': 'Unser Team wird Sie für eine persönliche Beratung kontaktieren.', 'Send another message': 'Weitere Nachricht senden',
  'First name': 'Vorname', 'Last name': 'Nachname', Subject: 'Betreff', Message: 'Nachricht', 'Product enquiry': 'Produktanfrage', 'Material sample': 'Materialprobe', 'Delivery question': 'Frage zur Lieferung', 'Showroom visit': 'Showroom-Besuch', 'I agree to the Privacy Policy.': 'Ich stimme der Datenschutzerklärung zu.', 'Something went wrong. Please try again.': 'Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut.', 'Send message': 'Nachricht senden',
  'Your details': 'Ihre Angaben', 'Project context': 'Projektkontext', 'Thank you,': 'Vielen Dank,', 'Start a personal consultation': 'Persönliche Beratung starten', 'Tell us how to reach you. The next step is optional and helps us prepare.': 'Sagen Sie uns, wie wir Sie erreichen. Der nächste Schritt ist optional und hilft uns bei der Vorbereitung.', 'Share a little about the room, timeline and budget.': 'Erzählen Sie uns etwas über Raum, Zeitplan und Budget.', 'Room type': 'Raumtyp', 'Select an option': 'Option auswählen', 'Open-plan space': 'Offener Wohnbereich', 'Entire residence': 'Gesamte Wohnung', 'Project location': 'Projektstandort', Timeline: 'Zeitraum', Flexible: 'Flexibel', Budget: 'Budget', 'Not decided': 'Noch nicht entschieden',
  'Material samples and delivery estimates are provided during your personal consultation.': 'Materialproben und Lieferzeiten werden während Ihrer persönlichen Beratung besprochen.', 'Every junction is considered for long-term repair and renewal. Covers can be replaced, surfaces refinished and individual components serviced.': 'Jede Verbindung ist auf langfristige Reparatur und Erneuerung ausgelegt. Bezüge können ersetzt, Oberflächen aufgearbeitet und einzelne Komponenten gewartet werden.', 'All products': 'Alle Produkte', 'From': 'Ab',
  'This room is empty.': 'Dieser Raum ist leer.', 'The page you are looking for may have moved.': 'Die gesuchte Seite wurde möglicherweise verschoben.', 'Return home': 'Zur Startseite', 'Page not found': 'Seite nicht gefunden',
  Sofas: 'Sofas', 'Lounge chairs': 'Loungesessel', Tables: 'Tische', Accessories: 'Accessoires', Wood: 'Holz', Textile: 'Textilien', Leather: 'Leder', Metal: 'Metall', Stone: 'Stein', All: 'Alle', 'Material families': 'Materialfamilien',
  Contour: 'Kontur', Still: 'Still', Field: 'Feld',
  'Try removing a material, color or price filter.': 'Entfernen Sie einen Material-, Farb- oder Preisfilter.', Collection: 'Kollektion',
  'Rooms in use.': 'Räume, die gelebt werden.', 'View project': 'Projekt ansehen', 'Materials with a future.': 'Materialien mit Zukunft.',
  'Chosen for tactility, resilience and the character they develop through use.': 'Ausgewählt für Haptik, Beständigkeit und ihren Charakter, der durch Gebrauch entsteht.',
  'Compatible pieces': 'Passende Möbel', 'Made to be maintained.': 'Gemacht für lange Pflege.', 'Ask about care': 'Nach Pflege fragen',
  Products: 'Produkte', 'All projects': 'Alle Projekte', 'Furniture in this project': 'Möbel in diesem Projekt',
  'Residential interior': 'Wohninterieur', 'Furniture and material direction': 'Möbel- und Materialkonzept', Dimensions: 'Maße',
  Designer: 'Designer', 'Lead time': 'Lieferzeit', 'Designed for daily use': 'Für den täglichen Gebrauch entworfen',
  'Comfort, resolved through structure.': 'Komfort, durch Struktur gelöst.', 'Related pieces': 'Passende Möbel',
}

export function translateText(locale: Locale, text: string) {
  return locale === 'de' ? germanText[text] ?? text : text
}
