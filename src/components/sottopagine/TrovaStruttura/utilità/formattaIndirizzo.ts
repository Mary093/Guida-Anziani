/**
 * Utilities per la formattazione di indirizzi e nomi da tag OpenStreetMap.
 */

/**
 * Estrae il nome di una feature dai tag OSM.
 * Prova diversi tag in ordine di preferenza: name, official_name, alt_name.
 * 
 * @param tags - Tag OSM della feature
 * @param fallback - Nome di fallback se nessun tag contiene un nome
 * @returns Il nome della feature
 * 
 * @example
 * featureName({ name: "Ospedale San Giovanni" }, "Struttura") 
 * // Returns: "Ospedale San Giovanni"
 * 
 * featureName({ official_name: "ASL Bari" }, "Struttura")
 * // Returns: "ASL Bari"
 */
export const featureName = (tags: Record<string, string>, fallback: string): string =>
    tags.name || tags["official_name"] || tags["alt_name"] || fallback;

/**
 * Formatta un indirizzo completo dai tag OSM.
 * Combina via, numero civico, CAP, città e provincia in un formato leggibile.
 * 
 * Formato output: "Via Roma 123 • 70100 Bari • BA"
 * 
 * @param tags - Tag OSM contenenti informazioni sull'indirizzo
 * @returns Indirizzo formattato o undefined se non ci sono dati sufficienti
 * 
 * @example
 * featureAddress({
 *   "addr:street": "Via Roma",
 *   "addr:housenumber": "123",
 *   "addr:postcode": "70100",
 *   "addr:city": "Bari",
 *   "addr:province": "BA"
 * })
 * // Returns: "Via Roma 123 • 70100 Bari • BA"
 */
export const featureAddress = (tags: Record<string, string>): string | undefined => {
    const parts = [
        // Parte 1: Via e numero civico
        [tags["addr:street"], tags["addr:housenumber"]].filter(Boolean).join(" "),

        // Parte 2: CAP e città (o town o village)
        [
            tags["addr:postcode"],
            tags["addr:city"] || tags["addr:town"] || tags["addr:village"]
        ].filter(Boolean).join(" "),

        // Parte 3: Provincia o stato o regione
        tags["addr:province"] || tags["addr:state"] || tags["addr:region"],
    ].filter((part) => part && part.trim().length > 0);

    return parts.length ? parts.join(" • ") : undefined;
};

/**
 * Sanitizza un CAP rimuovendo caratteri non numerici e limitando a 5 cifre.
 * 
 * @param value - Stringa da sanitizzare
 * @returns CAP valido (solo numeri, max 5 cifre)
 * 
 * @example
 * sanitizeCap("70100") // Returns: "70100"
 * sanitizeCap("7010a") // Returns: "70100"
 * sanitizeCap("701234") // Returns: "70123"
 */
export const sanitizeCap = (value: string): string =>
    value.replace(/\D/g, "").slice(0, 5);

/**
 * Descrive il tipo di amenity/struttura in italiano basandosi sui tag OSM.
 * 
 * @param tags - Tag OSM della feature
 * @returns Descrizione in italiano del tipo di struttura
 * 
 * @example
 * describeAmenity({ amenity: "hospital" }) // Returns: "Ospedale"
 * describeAmenity({ healthcare: "clinic" }) // Returns: "Clinica"
 * describeAmenity({ office: "townhall" }) // Returns: "Municipio"
 */
export const describeAmenity = (tags: Record<string, string>): string => {
    const { amenity, healthcare, office } = tags;

    if (amenity) {
        switch (amenity) {
            case "hospital":
                return "Ospedale";
            case "clinic":
                return "Clinica";
            case "doctors":
                return "Studio medico";
            case "pharmacy":
                return "Farmacia";
            case "dentist":
                return "Dentista";
            case "nursing_home":
                return "Casa di riposo";
            case "social_facility":
                return "Servizio sociale";
            default:
                return amenity;
        }
    }

    if (healthcare) {
        switch (healthcare) {
            case "hospital":
                return "Ospedale";
            case "clinic":
                return "Clinica";
            case "doctor":
                return "Studio medico";
            default:
                return healthcare;
        }
    }

    if (office) {
        if (["government", "administrative"].includes(office)) {
            return "Ufficio amministrativo";
        }
        if (office === "townhall") {
            return "Municipio";
        }
        return office;
    }

    return "Struttura";
};
