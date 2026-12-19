const lerosData = {
  categories: [
    ["🏖️","Παραλίες","Παραλίες και ήσυχοι όρμοι","beaches"],
    ["🏨","Διαμονή","Ξενοδοχεία και καταλύματα","hotels"],
    ["🍽️","Φαγητό & ποτό","Ταβέρνες, καφέ και μπαρ","restaurants"],
    ["🏛️","Ιστορία & πολιτισμός","Κάστρα, μουσεία και μνημεία","history"],
    ["⛵","Δραστηριότητες","Καταδύσεις, σκάφη και εκδρομές","activities"],
    ["🚗","Μετακινήσεις","Ταξί, ενοικιάσεις και οδηγίες","transport"],
    ["🛍️","Αγορές","Τοπικά προϊόντα και καταστήματα","shopping"],
    ["🩺","Χρήσιμες υπηρεσίες","Φαρμακεία, ΑΤΜ και υγεία","services"]
  ],

  beaches: [
    ["Άλιντα","Οργανωμένη ακτή με άμμο και ψιλό βότσαλο.","https://www.google.com/maps/search/Alinda+Beach+Leros"],
    ["Δύο Λισκάρια","Μικρός προστατευμένος όρμος με φυσική σκιά.","https://www.google.com/maps/search/Dyo+Liskaria+Leros"],
    ["Βρωμόλιθος","Δημοφιλής παραλία κοντά στο Παντέλι.","https://www.google.com/maps/search/Vromolithos+Beach+Leros"],
    ["Παντέλι","Γραφικός κόλπος με ψαρόβαρκες και ταβέρνες.","https://www.google.com/maps/search/Panteli+Beach+Leros"],
    ["Γούρνα","Ήρεμη παραλία με ρηχά νερά και ηλιοβασίλεμα.","https://www.google.com/maps/search/Gourna+Beach+Leros"],
    ["Αγία Κιουρά","Ήσυχος όρμος με αυθεντικό φυσικό τοπίο.","https://www.google.com/maps/search/Agia+Kioura+Leros"],
    ["Μπλεφούτης","Μικρός βόρειος κόλπος με καθαρά νερά.","https://www.google.com/maps/search/Blefoutis+Leros"],
    ["Κόκκινα","Νότια παραλία με ήρεμη ατμόσφαιρα.","https://www.google.com/maps/search/Kokkina+Beach+Leros"],
    ["Ξηρόκαμπος","Παραλία στο νότιο τμήμα του νησιού.","https://www.google.com/maps/search/Xerokampos+Leros"]
  ],

  experiences: [
    ["🏰","Κάστρο Παναγίας","Βυζαντινό κάστρο στον λόφο Απιτύκι με πανοραμική θέα.","https://leros.gr/ova_por/castle-leros/"],
    ["⚓","Λακκί","Ιδιαίτερη αρχιτεκτονική και ένα από τα μεγαλύτερα φυσικά λιμάνια.","https://www.google.com/maps/search/Lakki+Leros"],
    ["🎖️","Πολεμικό Μουσείο","Μουσείο μέσα στις ιστορικές υπόγειες στοές της Μερικιάς.","https://leros.gr/ova_por/leros-war-museum/"],
    ["🤿","Καταδύσεις","Κρυστάλλινα νερά και υποβρύχια ιστορία.","https://www.google.com/search?q=καταδύσεις+Λέρος"],
    ["⛵","Θαλάσσιες εκδρομές","Εκδρομές σε γειτονικά νησιά και κρυφούς όρμους.","https://www.google.com/search?q=θαλάσσιες+εκδρομές+Λέρος"],
    ["🏛️","Μουσεία Λέρου","Αρχαιολογικά, εκκλησιαστικά και ιστορικά εκθέματα.","https://leros.gr/cat_por/museums/"]
  ]
};
lerosData.photos = [
  {
    title: "Άλιντα",
    category: "Παραλίες",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Alinda%2C%20Leros.%20-%20panoramio.jpg",
    credit: "Φωτογραφία: Wikimedia Commons",
    source: "https://commons.wikimedia.org/wiki/Category:Alinda_(Leros)"
  },
  {
    title: "Παντέλι",
    category: "Παραλίες",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Panteli%20evening%20panorama.jpg",
    credit: "Φωτογραφία: Wikimedia Commons",
    source: "https://commons.wikimedia.org/wiki/Category:Leros"
  },
  {
    title: "Δύο Λισκάρια",
    category: "Παραλίες",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Dyo%20Liskaria%20beach%20in%20Leros%20island%2C%20Greece%20-%20panoramio.jpg",
    credit: "Φωτογραφία: Wikimedia Commons",
    source: "https://commons.wikimedia.org/wiki/Category:Leros"
  },
  {
    title: "Πύργος Μπελλένη",
    category: "Αξιοθέατα",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Leros%20Belenis%20Tower-01.jpg",
    credit: "Φωτογραφία: Wikimedia Commons",
    source: "https://commons.wikimedia.org/wiki/Category:Alinda_(Leros)"
  },
  {
    title: "Λακκί",
    category: "Περιοχές",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Leros%20veduta%20di%20Platanos%20001.jpg",
    credit: "Φωτογραφία: Wikimedia Commons",
    source: "https://commons.wikimedia.org/wiki/Category:Lakki,_Leros"
  },
  {
    title: "Πολεμικό Μουσείο",
    category: "Ιστορία",
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/The%20entrance%20of%20Leros%20War%20Museum.jpg",
    credit: "Φωτογραφία: Wikimedia Commons",
    source: "https://commons.wikimedia.org/wiki/Category:History_of_Leros"
  }
];
