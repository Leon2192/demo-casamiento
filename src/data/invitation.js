const publicFile = (path) => `${import.meta.env.BASE_URL}${path}`;
const eventStart = '2027-02-26T20:00:00-03:00';

export const invitation = {
  names: ['Paula', 'Luis'],
  start: eventStart,
  end: '2027-02-27T03:00:00-03:00',
  timeZone: 'America/Argentina/Buenos_Aires',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Obelisco%2C%20Buenos%20Aires%2C%20Argentina',
  ceremony: {
    at: eventStart,
    venue: 'Parroquia San Gabriel de la Dolorosa',
    address: 'Gaspar Campos 759, Vicente López',
  },
  party: {
    at: '2027-02-26T22:00:00-03:00',
    venue: 'Altos de Olivos',
    address: 'Francisco Borges 100, Olivos',
  },
  message: 'L’amour vainc tout',
  galleryMessage: 'Un poquito de nuestra historia',
  closingImage: publicFile('images/gracias.jpeg'),
  dressCode: 'Elegante',
  dressCodeNote: 'Reservamos los tonos blanco, marfil, crema, plateado, grises y similares para la novia.',
  childrenNotice: '',
  gift: {
    alias: 'casamiento.alias',
    holder: 'Titular de Ejemplo',
    bank: 'Banco de Ejemplo',
    cbu: '0000000000000000000001',
  },
  additionalInfo: 'Estacionamiento disponible en el lugar del evento',
  cover: publicFile('images/portada.jpeg'),
  audio: '',
  gallery: [
    { src: publicFile('images/galeria/1.jpeg'), alt: 'Paula y Luis abrazados al aire libre' },
    { src: publicFile('images/galeria/2.jpeg'), alt: 'Paula y Luis sentados en el teatro' },
    { src: publicFile('images/galeria/3.jpeg'), alt: 'Paula y Luis brindando con anteojos blancos' },
    { src: publicFile('images/galeria/4.jpeg'), alt: 'Paula y Luis junto a una baranda' },
  ],
};
