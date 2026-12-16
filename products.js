// ============================================
// CARIMOSHOP241.COM — liste des produits et des prix (catalogue Carimo, prix en FCFA)
// Pour modifier un prix : changez le texte après  prix:  (ex. prix: "15 000 FCFA").
// Prix inconnu : laisser prix: "" → le site affiche « Prix en boutique ».
// Pour ajouter un produit : copiez un bloc { ... } et modifiez-le.
// Catégories possibles : "visage", "cheveux", "corps", "bienetre"
// ============================================

const PRODUITS = [
  // ---------- Gammes complètes ----------
  { id: "metiss", nom: "Gamme Carimo Métiss GM", categorie: "visage", image: "images/metiss-gm.jpg", badge: "Gamme", prix: "60 000 FCFA",
    description: "La gamme Teint Métiss au complet, pour un teint lumineux et uniforme.",
    atouts: ["Éclaircissant", "Anti-taches", "Nourrissant"],
    contenu: ["Gel de douche Métiss", "Lait Teint Métiss super éclaircissant", "Lait nourrissant", "Lotion visage super éclaircissante", "Lotion anti-taches super éclaircissante", "Savon Métiss", "Crème visage Métiss"] },
  { id: "eclat", nom: "Gamme Carimo Éclat", categorie: "visage", image: "images/eclat.jpg", badge: "Gamme", prix: "50 000 FCFA",
    description: "La gamme Carimo Éclat, adaptée à tous les types de peaux.",
    atouts: ["Clarifiant", "Tous types de peaux"],
    contenu: ["Lait clarifiant (500 ml)", "Gel de douche", "Lotion visage Éclat", "Lotion anti-taches mains & pieds", "Crème Éclat", "Savon Éclat clarifiant"] },
  { id: "nature", nom: "Gamme Carimo Nature", categorie: "visage", image: "images/nature.jpg", badge: "Gamme", prix: "35 000 FCFA",
    description: "Conçue pour tous les types de peaux, elle procure une hydratation optimale en laissant une sensation de fraîcheur.",
    atouts: ["Tous types de peaux", "Hydratation", "Fraîcheur"],
    contenu: ["Gel de douche exfoliant", "Lait clarifiant", "Lotion visage purifiante", "Crème Nature", "Savon Nature"] },
  { id: "brillance", nom: "Gamme Brillance", categorie: "visage", image: "images/brillance.jpg", badge: "Gamme", prix: "",
    description: "La gamme Brillance Plus pour le visage et le corps.",
    atouts: ["Hydratant", "Rajeunissant", "Uniformise le teint", "Clarifiant"],
    contenu: ["Gel douche Brillance Plus", "Lotion visage", "Nettoyant visage", "Crème visage", "Crème de corps", "Masque éclaircissant", "Sérum éclaircissant pour visage"] },

  // ---------- Corps & huiles ----------
  { id: "vergetures", nom: "Huile vergetures", categorie: "corps", image: "images/produits/huile-vergetures.jpg", badge: "", prix: "20 000 FCFA",
    description: "Huile Carimo contre les vergetures, 100 % bio.", atouts: ["Vergetures", "100 % bio"], contenu: ["Huile vergetures Carimo"] },
  { id: "velours", nom: "Huile Velours du corps", categorie: "corps", image: "images/huile-velours.jpg", badge: "", prix: "10 000 FCFA",
    description: "Un mélange ciblé d'huiles végétales pour le visage et le corps.", atouts: ["Visage & corps", "Huiles végétales", "150 ml"], contenu: ["Huile Velours du corps, 150 ml"] },
  { id: "gommage", nom: "Gommage Fabulous", categorie: "corps", image: "images/produits/gommage-fabulous.jpg", badge: "", prix: "10 000 FCFA",
    description: "Le gommage Carimo Fabulous pour le corps.", atouts: ["Gommage", "Corps"], contenu: ["Gommage Fabulous"] },
  { id: "depilatoire", nom: "Crème dépilatoire", categorie: "corps", image: "images/produits/creme-depilatoire.jpg", badge: "", prix: "10 000 FCFA",
    description: "Crème dépilatoire Carimo.", atouts: ["Épilation"], contenu: ["Crème dépilatoire"] },
  { id: "solaire", nom: "Crème solaire SPF 50 (blanche)", categorie: "corps", image: "images/creme-solaire.jpg", badge: "", prix: "10 000 FCFA",
    description: "Crème solaire Carimo qui protège et hydrate la peau.", atouts: ["SPF 50", "Protège & hydrate", "100 ml"], contenu: ["Crème solaire SPF 50, 100 ml"] },
  { id: "solaire-rose", nom: "Crème solaire SPF 50+ (rose)", categorie: "corps", image: "images/produits/creme-solaire-rose.jpg", badge: "", prix: "25 000 FCFA",
    description: "Crème solaire Carimo à haute protection, flacon rose.", atouts: ["SPF 50+", "Protège & hydrate"], contenu: ["Crème solaire SPF 50+ (rose)"] },

  // ---------- Laits & lotions ----------
  { id: "lait-metiss", nom: "Lait Carimo Teint Métiss", categorie: "corps", image: "images/produits/lait-teint-metiss.jpg", badge: "", prix: "20 000 FCFA",
    description: "Le lait corporel de la gamme Teint Métiss.", atouts: ["Lait", "Teint Métiss"], contenu: ["Lait Carimo Teint Métiss"] },
  { id: "lait-reparateur", nom: "Lait hydratant et réparateur", categorie: "corps", image: "images/produits/lait-hydratant-reparateur.jpg", badge: "", prix: "10 000 FCFA",
    description: "Lait Carimo qui hydrate et répare la peau.", atouts: ["Lait", "Hydratant", "Réparateur"], contenu: ["Lait hydratant et réparateur"] },
  { id: "lait-jour", nom: "Nouveau lait hydratant jour", categorie: "corps", image: "images/produits/lait-hydratant-jour.jpg", badge: "Nouveau", prix: "10 000 FCFA",
    description: "Le nouveau lait hydratant Carimo pour la journée.", atouts: ["Lait", "Hydratant", "Jour"], contenu: ["Lait hydratant jour"] },
  { id: "lait-blancheur", nom: "Lait extra blancheur", categorie: "corps", image: "images/produits/lait-extra-blancheur.jpg", badge: "", prix: "25 000 FCFA",
    description: "Lait corporel Carimo extra blancheur.", atouts: ["Lait", "Extra blancheur"], contenu: ["Lait extra blancheur"] },
  { id: "lotion-metisse", nom: "Lotion visage Métisse 60 ml", categorie: "visage", image: "images/produits/lotion-visage-metisse.jpg", badge: "", prix: "5 000 FCFA",
    description: "Lotion pour le visage de la gamme Métisse, 60 ml.", atouts: ["Lotion", "Visage", "60 ml"], contenu: ["Lotion visage Métisse, 60 ml"] },
  { id: "lotion-eclat", nom: "Lotion visage Éclat", categorie: "visage", image: "images/produits/lotion-visage-eclat.jpg", badge: "", prix: "5 000 FCFA",
    description: "Lotion pour le visage de la gamme Éclat.", atouts: ["Lotion", "Visage"], contenu: ["Lotion visage Éclat"] },
  { id: "lotion-quintaux", nom: "Lotion anti-quintaux 170 ml", categorie: "corps", image: "images/produits/lotion-anti-quintaux.jpg", badge: "", prix: "5 000 FCFA",
    description: "Lotion anti-quintaux Carimo Métiss, 170 ml.", atouts: ["Lotion", "Anti-quintaux", "170 ml"], contenu: ["Lotion anti-quintaux, 170 ml"] },

  // ---------- Visage ----------
  { id: "creme-eclat", nom: "Crème visage Éclat", categorie: "visage", image: "images/produits/creme-visage-eclat.jpg", badge: "", prix: "5 000 FCFA",
    description: "La crème pour le visage de la gamme Éclat.", atouts: ["Crème", "Visage"], contenu: ["Crème visage Éclat"] },
  { id: "creme-lumiere", nom: "Crème visage anti-mami (Lumière)", categorie: "visage", image: "images/produits/creme-anti-mami.jpg", badge: "", prix: "10 000 FCFA",
    description: "Crème visage Lumière Carimo, anti-mami.", atouts: ["Crème", "Anti-mami"], contenu: ["Crème visage Lumière"] },
  { id: "creme-metiss-pm", nom: "Crème visage Métiss PM", categorie: "visage", image: "images/produits/creme-visage-metiss-pm.jpg", badge: "", prix: "",
    description: "La crème visage de la gamme Métiss, petit modèle.", atouts: ["Crème", "Métiss"], contenu: ["Crème visage Métiss PM"] },

  // ---------- Cheveux ----------
  { id: "silky", nom: "Carimo Silky", categorie: "cheveux", image: "images/silky-cheveux.jpg", badge: "Gamme", prix: "",
    description: "La gamme Carimo pour cheveux, à l'huile d'argan, pour tous les types de cheveux.",
    atouts: ["Huile d'argan", "Tous types de cheveux", "Répare & revitalise"],
    contenu: ["Shampoing restructurant", "Masque revitalisant (250 ml)", "Crème bouclante (240 ml)", "Spray brillant rafraîchissant", "Huile capillaire"] },

  // ---------- Bien-être & parfum ----------
  { id: "extase", nom: "Parfum Bonbon Extase", categorie: "bienetre", image: "images/bonbon-extase.jpg", badge: "", prix: "20 000 FCFA",
    description: "Bonbon Extase by Carimo.", atouts: ["Parfum", "Pour femme"], contenu: ["Bonbon Extase by Carimo"] },
  { id: "glutathione", nom: "Liposomal Glutathione", categorie: "bienetre", image: "images/glutathione.jpg", badge: "", prix: "20 000 FCFA",
    description: "Complément alimentaire en gouttes, 1500 mg, pour l'éclat du teint et la vitalité.", atouts: ["1500 mg", "Complément alimentaire", "60 ml"], contenu: ["Liposomal Glutathione 1500 mg, 60 ml"] },
  { id: "gelules", nom: "Gélules éclaircissantes", categorie: "bienetre", image: "images/produits/gelules-eclaircissantes.jpg", badge: "", prix: "25 000 FCFA",
    description: "Les gélules éclaircissantes Carimo.", atouts: ["Gélules", "Éclat du teint"], contenu: ["Gélules éclaircissantes"] },

  // ---------- Savons ----------
  { id: "savon-or", nom: "Savon Teint d'Or", categorie: "corps", image: "images/produits/savon-teint-dor.jpg", badge: "", prix: "8 000 FCFA",
    description: "Savon Carimo Teint d'Or, 24K Gold.", atouts: ["Savon", "24K Gold"], contenu: ["Savon Teint d'Or"] },
  { id: "savon-metiss", nom: "Savon Métiss", categorie: "corps", image: "images/produits/savon-metiss.jpg", badge: "", prix: "5 000 FCFA",
    description: "Le savon de la gamme Métiss.", atouts: ["Savon", "Métiss"], contenu: ["Savon Métiss"] },
];

const CATEGORIES = {
  visage: "Visage & teint",
  cheveux: "Cheveux",
  corps: "Corps",
  bienetre: "Bien-être",
};
