export const CLINIC_INFO = {
  name: "Centre Vétérinaire d'Adidogomé",
  shortName: "C.V.A",
  doctor: "Dr HOUNKPATI Komla Agbéko",
  phoneDisplay: "+228 90 07 70 99",
  phoneHref: "tel:+22890077099",
  whatsappNumber: "22890077099",
  address: "Boulevard du 30 Août, Adidogomé, Lomé",
  landmark: "En face de l'antenne TV7",
  mapsUrl: "https://maps.app.goo.gl/RdoSue2ovv19Dt1c9",
};

export const WHATSAPP_DEFAULT_MESSAGE =
  "Bonjour Docteur Hounkpati, je vous écris depuis le site du Centre Vétérinaire d'Adidogomé. J'aimerais avoir un renseignement ou prendre rendez-vous pour mon animal.";

export function buildWhatsAppUrl(message = WHATSAPP_DEFAULT_MESSAGE) {
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
