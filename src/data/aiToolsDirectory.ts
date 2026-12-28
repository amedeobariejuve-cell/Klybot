export type SupportedLanguage = 'it' | 'en' | 'es' | 'fr' | 'de' | 'pt' | 'ar' | 'zh' | 'ja' | 'hi' | 'ru';

export interface DirectoryTool {
  id: string;
  name: string;
  category: string;
  badge: string;
  isEmerging?: boolean;
  isFree?: boolean;
  pricingPlan?: 'free' | 'freemium' | 'paid';
  isSponsored?: boolean;
  sponsorPlan?: string;
  submittedBy?: string;
  imageUrl: string;
  affiliateUrl: string;
  rating: number;
  description: Record<string, string>;
  utility: Record<string, string>;
  samplePrompt: Record<string, string>;
  keywords: string[];
}

export const DIRECTORY_AI_TOOLS: DirectoryTool[] = [
  // --- E-commerce & Foto Prodotto ---
  {
    id: 'flair-ai',
    name: 'Flair AI',
    category: 'E-commerce & Foto',
    badge: 'Foto Prodotto',
    isEmerging: true,
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://flair.ai',
    rating: 4.9,
    description: {
      it: 'Il principale assistente di design AI per generare fotografie di prodotti commerciali ed e-commerce.',
      en: 'The premier AI design assistant for generating commercial product photography and e-commerce shots.',
      es: 'El principal asistente de diseño de IA para generar fotografía comercial y de comercio electrónico.',
      fr: 'Le premier assistant de design IA pour la photographie de produits et e-commerce.',
      de: 'Der führende KI-Design-Assistent für kommerzielle Produktfotografie und E-Commerce.',
    },
    utility: {
      it: 'Crea sfondi mozzafiato e contesti realistici per bottiglie, scarpe, cosmetici e prodotti Shopify.',
      en: 'Creates stunning backgrounds and realistic contexts for bottles, shoes, cosmetics, and Shopify products.',
      es: 'Crea fondos impresionantes y contextos realistas para botellas, zapatos y cosméticos.',
      fr: 'Crée des arrière-plans époustouflants et des contextes réalistes pour les produits.',
      de: 'Erstellt atemberaubende Hintergründe und realistische Kontexte für Produkte.',
    },
    samplePrompt: {
      it: 'Flacone di profumo di lusso su una roccia vulcanica con acqua cristallina e spruzzi, 4k',
      en: 'Luxury perfume bottle on a volcanic rock with crystal clear water and splashes, 4k',
      es: 'Frasco de perfume de lujo sobre roca volcánica con agua cristalina y salpicaduras',
      fr: 'Flacon de parfum de luxe sur roche volcanique avec eau cristalline et éclaboussures',
      de: 'Luxus-Parfümflasche auf vulkanischem Gestein mit klarem Wasser und Spritzern',
    },
    keywords: ['foto', 'prodotto', 'ecommerce', 'shopify', 'flair', 'cosmetici', 'scarpe', 'bottiglia'],
  },
  {
    id: 'pebblely',
    name: 'Pebblely',
    category: 'E-commerce & Foto',
    badge: 'Sfondi AI',
    isEmerging: true,
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://pebblely.com',
    rating: 4.8,
    description: {
      it: 'Trasforma foto di prodotti amatoriali in scatti pubblicitari professionali con un clic.',
      en: 'Turns amateur product photos into professional advertising shots with one click.',
      es: 'Convierte fotos de productos amateur en tomas publicitarias profesionales con un clic.',
      fr: 'Transforme des photos de produits amateurs en clichés publicitaires pros.',
      de: 'Verwandelt Amateur-Produktfotos mit einem Klick in professionelle Werbeaufnahmen.',
    },
    utility: {
      it: 'Perfetto per negozi Shopify e Amazon per aumentare le conversioni con immagini pulite.',
      en: 'Perfect for Shopify and Amazon stores to boost conversions with clean images.',
      es: 'Perfecto para tiendas Shopify y Amazon para aumentar conversiones.',
      fr: 'Parfait pour les boutiques Shopify et Amazon pour booster les conversions.',
      de: 'Perfekt für Shopify- und Amazon-Shops zur Steigerung der Conversion.',
    },
    samplePrompt: {
      it: 'Cuffie wireless su un podio minimalista bianco con illuminazione soffusa',
      en: 'Wireless headphones on a minimalist white podium with soft lighting',
      es: 'Auriculares inalámbricos en un podio minimalista blanco con iluminación suave',
      fr: 'Casque sans fil sur un podium minimaliste blanc avec éclairage doux',
      de: 'Kabellose Kopfhörer auf einem minimalistischen weißen Podium',
    },
    keywords: ['foto', 'prodotto', 'ecommerce', 'pebblely', 'amazon', 'shopify', 'sfondo'],
  },
  {
    id: 'photoroom',
    name: 'Photoroom',
    category: 'E-commerce & Foto',
    badge: 'Rimozione & Studio',
    imageUrl: 'https://images.unsplash.com/photo-1572584449339-0a73400a4aeb?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://www.photoroom.com',
    rating: 4.9,
    description: {
      it: 'Editor fotografico AI per rimuovere sfondi e creare cataloghi di prodotti perfetti.',
      en: 'AI photo editor to remove backgrounds and create flawless product catalogs.',
      es: 'Editor de fotos con IA para eliminar fondos y crear catálogos perfectos.',
      fr: 'Éditeur photo IA pour supprimer les arrière-plans et créer des catalogues.',
      de: 'KI-Fotoeditor zum Entfernen von Hintergründen und Erstellen von Katalogen.',
    },
    utility: {
      it: 'Rimuove lo sfondo all\'istante e posiziona il prodotto in ambientazioni curate.',
      en: 'Instantly removes background and places products in curated environments.',
      es: 'Elimina el fondo al instante y coloca el producto en entornos cuidados.',
      fr: 'Supprime l\'arrière-plan instantanément et place le produit dans un décor.',
      de: 'Entfernt den Hintergrund sofort und platziert Produkte in Umgebungen.',
    },
    samplePrompt: {
      it: 'Scarpa da ginnastica in sospensione con sfondo sfumato astratto',
      en: 'Sneaker shoe floating in mid-air with abstract gradient background',
      es: 'Zapatilla deportiva flotando en el aire con fondo degradado abstracto',
      fr: 'Sneaker flottant dans les airs avec fond dégradé abstrait',
      de: 'Sneaker in der Luft schwebend mit abstraktem Farbverlauf-Hintergrund',
    },
    keywords: ['foto', 'prodotto', 'ecommerce', 'photoroom', 'sfondo', 'rimozione'],
  },

  // --- Presentazioni & Slide ---
  {
    id: 'gamma-app',
    name: 'Gamma App',
    category: 'Presentazioni & Slide',
    badge: 'Slide & Web',
    imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://gamma.app',
    rating: 4.9,
    description: {
      it: 'Crea presentazioni, documenti e slide interattive sbalorditive in pochi secondi con l\'AI.',
      en: 'Create stunning presentations, documents, and interactive slides in seconds with AI.',
      es: 'Crea presentaciones, documentos y diapositivas interactivas impresionantes en segundos.',
      fr: 'Créez des présentations, documents et diapositives interactives en quelques secondes.',
      de: 'Erstellen Sie in Sekundenschnelle beeindruckende Präsentationen und interaktive Slides.',
    },
    utility: {
      it: 'Ideale per pitch deck di startup, lezioni universitarie e presentazioni commerciali.',
      en: 'Ideal for startup pitch decks, university lectures, and business presentations.',
      es: 'Ideal para pitch decks de startups, conferencias universitarias y presentaciones.',
      fr: 'Idéal pour les pitch decks de startups, cours universitaires et présentations.',
      de: 'Ideal für Startup-Pitch-Decks, Universitätsvorlesungen und Geschäftspräsentationen.',
    },
    samplePrompt: {
      it: 'Presentazione di 10 slide su una strategia di marketing digitale B2B',
      en: '10-slide presentation on a B2B digital marketing strategy',
      es: 'Presentación de 10 diapositivas sobre una estrategia de marketing digital B2B',
      fr: 'Présentation de 10 diapositives sur une stratégie de marketing digital B2B',
      de: '10-Folien-Präsentation über eine B2B-Digitalmarketing-Strategie',
    },
    keywords: ['presentazione', 'slide', 'gamma', 'pitch', 'deck', 'documento'],
  },
  {
    id: 'napkin-ai',
    name: 'Napkin AI',
    category: 'Presentazioni & Slide',
    badge: 'Grafici & Visual',
    isEmerging: true,
    imageUrl: 'https://images.unsplash.com/photo-1543286386-713bdd548da4?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://www.napkin.ai',
    rating: 4.8,
    description: {
      it: 'Trasforma testo e appunti in grafici, schemi visivi e diagrammi esplicativi all\'istante.',
      en: 'Turns text and notes into charts, visual schematics, and explanatory diagrams instantly.',
      es: 'Convierte texto y notas en gráficos, esquemas visuales y diagramas explicativos.',
      fr: 'Transforme du texte et des notes en graphiques et schémas explicatifs.',
      de: 'Verwandelt Text und Notizen sofort in Diagramme und erklärende Schemata.',
    },
    utility: {
      it: 'Perfetto per arricchire presentazioni, report e articoli con infografiche chiare.',
      en: 'Perfect for enriching presentations, reports, and articles with clear infographics.',
      es: 'Perfecto para enriquecer presentaciones, informes y artículos con infografías.',
      fr: 'Parfait pour enrichir des présentations et rapports avec des infographies.',
      de: 'Perfekt zur Anreicherung von Präsentationen und Berichten mit Infografiken.',
    },
    samplePrompt: {
      it: 'Crea un diagramma di flusso che spiega il funnel di conversione e-commerce',
      en: 'Create a flowchart explaining the e-commerce conversion funnel',
      es: 'Crea un diagrama de flujo que explique el embudo de conversión de comercio electrónico',
      fr: 'Créez un organigramme expliquant l\'entonnoir de conversion e-commerce',
      de: 'Erstellen Sie ein Flussdiagramm, das den E-Commerce-Conversion-Funnel erklärt',
    },
    keywords: ['presentazione', 'slide', 'napkin', 'grafico', 'diagramma', 'visual'],
  },
  {
    id: 'tome-app',
    name: 'Tome',
    category: 'Presentazioni & Slide',
    badge: 'Storytelling AI',
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://tome.app',
    rating: 4.8,
    description: {
      it: 'Generatore di storie visive e presentazioni interattive basate su intelligenza artificiale.',
      en: 'Visual storytelling generator and interactive presentations powered by AI.',
      es: 'Generador de narrativa visual y presentaciones interactivas impulsadas por IA.',
      fr: 'Générateur de narration visuelle et de présentations interactives.',
      de: 'Generator für visuelles Storytelling und interaktive Präsentationen.',
    },
    utility: {
      it: 'Crea presentazioni coinvolgenti con layout moderni, immagini generate e copy persuasivo.',
      en: 'Creates engaging presentations with modern layouts, generated images, and persuasive copy.',
      es: 'Crea presentaciones atractivas con diseños modernos e imágenes generadas.',
      fr: 'Crée des présentations engageantes avec des designs modernes et du texte.',
      de: 'Erstellt ansprechende Präsentationen mit modernen Layouts und KI-Bildern.',
    },
    samplePrompt: {
      it: 'Presenta la visione strategica di un nuovo brand di moda sostenibile',
      en: 'Present the strategic vision of a new sustainable fashion brand',
      es: 'Presenta la visión estratégica de una nueva marca de moda sostenible',
      fr: 'Présentez la vision stratégique d\'une nouvelle marque de mode durable',
      de: 'Präsentieren Sie die strategische Vision einer nachhaltigen Modemarke',
    },
    keywords: ['presentazione', 'slide', 'tome', 'storytelling', 'pitch'],
  },

  // --- Video & Cinema ---
  {
    id: 'kling-ai',
    name: 'Kling AI',
    category: 'Video & Cinema',
    badge: 'Video 4K',
    isEmerging: true,
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://klingai.org',
    rating: 4.9,
    description: {
      it: 'Generatore video cinematico avanzato con simulazione di fisica reale.',
      en: 'Advanced cinematic video generator with realistic physics simulation.',
      es: 'Generador de video cinematográfico avanzado con simulación física real.',
      fr: 'Générateur vidéo cinématographique avancé avec simulation physique.',
      de: 'Fortschrittlicher Kinovideo-Generator mit realistischer Physiksimulation.',
    },
    utility: {
      it: 'Ideale per creare clip cinematografiche, spot pubblicitari e sequenze d\'azione.',
      en: 'Ideal for cinematic clips, commercials, and action sequences.',
      es: 'Ideal para clips cinematográficos, comerciales y secuencias de acción.',
      fr: 'Idéal pour les clips cinématographiques, les spots publicitaires et l\'action.',
      de: 'Ideal für Kino-Clips, Werbespots und Actionszenen.',
    },
    samplePrompt: {
      it: 'Astronauta che cammina su Marte al tramonto, 4K, fotorealistico',
      en: 'Astronaut walking on Mars at sunset, 4K, photorealistic',
      es: 'Astronauta caminando en Marte al atardecer, 4K, fotorrealista',
      fr: 'Astronaute marchant sur Mars au coucher du soleil, 4K',
      de: 'Astronaut geht bei Sonnenuntergang auf dem Mars, 4K',
    },
    keywords: ['video', 'cinema', 'kling', '4k', 'movimento', 'film'],
  },
  {
    id: 'google-veo',
    name: 'Google Veo',
    category: 'Video & Cinema',
    badge: 'Google AI',
    imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://deepmind.google/technologies/veo/',
    rating: 4.8,
    description: {
      it: 'Modello video ad alta definizione di Google con coerenza visiva superiore.',
      en: 'Google high-definition video model with superior visual coherence.',
      es: 'Modelo de video de alta definición de Google con coherencia visual superior.',
      fr: 'Modèle vidéo haute définition de Google avec une cohérence visuelle supérieure.',
      de: 'Google High-Definition-Videomodell mit überlegener visueller Kohärenz.',
    },
    utility: {
      it: 'Perfetto per riprese aeree, timelapse e paesaggi ultra-dettagliati.',
      en: 'Perfect for aerial shots, timelapse, and ultra-detailed landscapes.',
      es: 'Perfecto para tomas aéreas, timelapse y paisajes ultra detallados.',
      fr: 'Parfait pour les prises de vue aériennes et les paysages ultra-détaillés.',
      de: 'Perfekt für Luftaufnahmen, Zeitraffers und ultra-detaillierte Landschaften.',
    },
    samplePrompt: {
      it: 'Drone shot di una foresta incantata all\'alba con nebbia dorata',
      en: 'Drone shot of an enchanted forest at dawn with golden mist',
      es: 'Toma de dron de un bosque encantado al amanecer con niebla dorada',
      fr: 'Vue de drone d\'une forêt enchantée à l\'aube avec brume dorée',
      de: 'Drohnenaufnahme eines verzauberten Waldes im Morgengrauen',
    },
    keywords: ['video', 'google', 'veo', 'drone', 'natura'],
  },
  {
    id: 'runway-gen3',
    name: 'Runway Gen-3 Alpha',
    category: 'Video & Cinema',
    badge: 'VFX & Motion',
    imageUrl: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://runwayml.com',
    rating: 4.9,
    description: {
      it: 'Suite leader per effetti speciali, motion brush e regia video generativa.',
      en: 'Leading suite for special effects, motion brush, and generative video direction.',
      es: 'Suite líder para efectos especiales, pincel de movimiento y dirección de video.',
      fr: 'Suite leader pour les effets spéciaux et le contrôle du mouvement vidéo.',
      de: 'Führende Suite für Spezialeffekte und generative Videoregie.',
    },
    utility: {
      it: 'Utilizzato dai VFX artist per animare porzioni specifiche di un\'inquadratura.',
      en: 'Used by VFX artists to animate specific portions of a shot.',
      es: 'Utilizado por artistas de VFX para animar porciones específicas.',
      fr: 'Utilisé par les artistes VFX pour animer des parties spécifiques.',
      de: 'Wird von VFX-Künstlern verwendet, um spezifische Bildteile zu animieren.',
    },
    samplePrompt: {
      it: 'Carrellata cinematografica attraverso un portale cyberpunk luminescente',
      en: 'Cinematic dolly shot through a glowing cyberpunk portal',
      es: 'Toma cinematográfica de travelling a través de un portal cyberpunk brillante',
      fr: 'Travelling cinématographique à travers un portail cyberpunk lumineux',
      de: 'Kamerafahrt durch ein leuchtendes Cyberpunk-Portal',
    },
    keywords: ['video', 'runway', 'vfx', 'motion', 'cyberpunk'],
  },
  {
    id: 'luma-dream',
    name: 'Luma Dream Machine',
    category: 'Video & Cinema',
    badge: '3D & Video',
    isEmerging: true,
    imageUrl: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://lumalabs.ai/dream-machine',
    rating: 4.8,
    description: {
      it: 'Modello video rapido basato su 3D e intelligenza artificiale generativa.',
      en: 'Fast video model powered by 3D understanding and generative AI.',
      es: 'Modelo de video rápido impulsado por comprensión 3D e IA generativa.',
      fr: 'Modèle vidéo rapide propulsé par la compréhension 3D et l\'IA générative.',
      de: 'Schnelles Videomodell basierend auf 3D-Verständnis und generativer KI.',
    },
    utility: {
      it: 'Ottimo per animare concept art 3D e dare vita a mondi fantastici in secondi.',
      en: 'Great for animating 3D concept art and bringing fantasy worlds to life in seconds.',
      es: 'Excelente para animar arte conceptual 3D y dar vida a mundos de fantasía.',
      fr: 'Idéal pour animer des concepts 3D et donner vie à des mondes fantastiques.',
      de: 'Hervorragend geeignet, um 3D-Concept-Art zum Leben zu erwecken.',
    },
    samplePrompt: {
      it: 'Un drago maestoso che si alza in volo sopra un castello medievale',
      en: 'A majestic dragon taking flight over a medieval castle',
      es: 'Un dragón majestuoso volando sobre un castillo medieval',
      fr: 'Un dragon majestueux prenant son envol au-dessus d\'un château médiéval',
      de: 'Ein majestätischer Drache fliegt über eine mittelalterliche Burg',
    },
    keywords: ['video', 'luma', '3d', 'dream', 'machine'],
  },
  {
    id: 'hailuo-minimax',
    name: 'Hailuo (MiniMax)',
    category: 'Video & Cinema',
    badge: 'Video Dinamico',
    isEmerging: true,
    imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://hailuoai.video',
    rating: 4.7,
    description: {
      it: 'Modello video ad alto dinamismo espressivo ed eccellente fluidità.',
      en: 'High-dynamism expressive video model with outstanding motion fluidity.',
      es: 'Modelo de video altamente dinámico y expresivo con gran fluidez.',
      fr: 'Modèle vidéo hautement dynamique et expressif avec une fluidité exceptionnelle.',
      de: 'Hochdynamisches, expressives Videomodell mit hervorragender Bewegungsfluidität.',
    },
    utility: {
      it: 'Perfetto per espressioni facciali realistiche e scene di interazione umana.',
      en: 'Perfect for realistic facial expressions and human interaction scenes.',
      es: 'Perfecto para expresiones faciales realistas y escenas de interacción humana.',
      fr: 'Parfait pour des expressions faciales réalistes et des interactions humaines.',
      de: 'Perfekt für realistische Gesichtsausdrücke und menschliche Interaktionsszenen.',
    },
    samplePrompt: {
      it: 'Primo piano ravvicinato di una ragazza che sorride dolcemente con luce naturale',
      en: 'Close-up portrait of a girl smiling gently in natural lighting',
      es: 'Primer plano de una niña sonriendo suavemente con luz natural',
      fr: 'Gros plan d\'une jeune fille souriant doucement sous un éclairage naturel',
      de: 'Nahaufnahme eines Mädchens, das bei natürlichem Licht sanft lächelt',
    },
    keywords: ['video', 'minimax', 'hailuo', 'dinamico', 'volto'],
  },

  // --- Avatar & UGC ---
  {
    id: 'heygen',
    name: 'HeyGen',
    category: 'Avatar & UGC',
    badge: 'LipSync & Avatar',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://www.heygen.com',
    rating: 4.9,
    description: {
      it: 'Leader globale per avatar parlanti realistici e traduzione video multilingua.',
      en: 'Global leader for realistic talking avatars and multilingual video translation.',
      es: 'Líder global en avatares parlantes realistas y traducción de videos.',
      fr: 'Leader mondial des avatars parlants réalistes et de la traduction vidéo.',
      de: 'Weltmarktführer für realistische sprechende Avatare und Videoübersetzung.',
    },
    utility: {
      it: 'Indispensabile per corsi e-learning, video aziendali e marketing multilingua.',
      en: 'Essential for e-learning courses, corporate videos, and multilingual marketing.',
      es: 'Esencial para cursos de e-learning, videos corporativos y marketing.',
      fr: 'Essentiel pour le e-learning, les vidéos d\'entreprise et le marketing.',
      de: 'Unverzichtbar für E-Learning, Unternehmensvideos und mehrsprachiges Marketing.',
    },
    samplePrompt: {
      it: 'Presentatore professionale che spiega una novità tecnologica con gesti naturali',
      en: 'Professional presenter explaining a tech breakthrough with natural gestures',
      es: 'Presentador profesional explicando un avance tecnológico con gestos',
      fr: 'Présentateur professionnel expliquant une innovation avec des gestes',
      de: 'Professioneller Moderator erklärt eine technologische Innovation',
    },
    keywords: ['avatar', 'heygen', 'lipsync', 'video', 'traduzione'],
  },
  {
    id: 'synthesia',
    name: 'Synthesia',
    category: 'Avatar & UGC',
    badge: 'Video Aziendali',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://www.synthesia.io',
    rating: 4.8,
    description: {
      it: 'Piattaforma di generazione video con avatar umani per presentazioni aziendali.',
      en: 'Human avatar video generation platform for corporate presentations.',
      es: 'Plataforma de generación de video con avatares para presentaciones.',
      fr: 'Plateforme de génération de vidéo avec avatars pour présentations.',
      de: 'Plattform zur Videogenerierung mit menschlichen Avataren.',
    },
    utility: {
      it: 'Trasforma documenti e PDF in video con presentatore in pochi minuti.',
      en: 'Turns documents and PDFs into presenter-led videos in minutes.',
      es: 'Convierte documentos y PDF en videos con presentador en minutos.',
      fr: 'Transforme des documents et PDF en vidéos avec présentateur.',
      de: 'Verwandelt Dokumente und PDFs in Minuten in Moderator-Videos.',
    },
    samplePrompt: {
      it: 'Tutorial aziendale sulla sicurezza informatica presentato da un esperto',
      en: 'Corporate cybersecurity tutorial presented by an expert',
      es: 'Tutorial corporativo de ciberseguridad presentado por un experto',
      fr: 'Tutoriel d\'entreprise sur la cybersécurité présenté par un expert',
      de: 'Unternehmens-Tutorial zur Cybersicherheit',
    },
    keywords: ['synthesia', 'avatar', 'aziende', 'tutorial', 'presentazione'],
  },
  {
    id: 'creatify',
    name: 'Creatify AI',
    category: 'Avatar & UGC',
    badge: 'E-commerce UGC',
    isEmerging: true,
    imageUrl: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://creatify.ai',
    rating: 4.7,
    description: {
      it: 'Crea video UGC (User Generated Content) con avatar per e-commerce e TikTok Ads.',
      en: 'Create UGC (User Generated Content) videos with avatars for e-commerce.',
      es: 'Crea videos UGC con avatares para comercio electrónico y anuncios.',
      fr: 'Créez des vidéos UGC avec des avatars pour l\'e-commerce et les pubs.',
      de: 'Erstellen Sie UGC-Videos mit Avataren für E-Commerce und TikTok Ads.',
    },
    utility: {
      it: 'Permette di testare centinaia di video pubblicitari per prodotti Shopify in un attimo.',
      en: 'Allows testing hundreds of ad videos for Shopify products instantly.',
      es: 'Permite probar cientos de videos publicitarios para Shopify al instante.',
      fr: 'Permet de tester des centaines de vidéos publicitaires instantanément.',
      de: 'Ermöglicht das sofortige Testen von Werbevideos für Shopify-Produkte.',
    },
    samplePrompt: {
      it: 'Video UGC dinamico per un prodotto di skincare con recensione entusiasta',
      en: 'Dynamic UGC video for a skincare product with an enthusiastic review',
      es: 'Video UGC dinámico para un producto de cuidado de la piel',
      fr: 'Vidéo UGC dynamique pour un produit de soin avec avis enthousiaste',
      de: 'Dynamisches UGC-Video für ein Skincare-Produkt',
    },
    keywords: ['ugc', 'creatify', 'ecommerce', 'tiktok', 'ads', 'avatar'],
  },

  // --- Voce & Audio ---
  {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    category: 'Voce & Audio',
    badge: 'Voce Umana 99%',
    isFree: true,
    imageUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://elevenlabs.io',
    rating: 5.0,
    description: {
      it: 'Sintesi vocale iper-realistica e clonazione vocale in 30+ lingue.',
      en: 'Hyper-realistic text-to-speech and voice cloning in 30+ languages.',
      es: 'Síntesis de voz hiperrealista y clonación en más de 30 idiomas.',
      fr: 'Synthèse vocale hyper-réaliste et clonage dans 30+ langues.',
      de: 'Hyperrealistisches Text-to-Speech und Sprachklonen in 30+ Sprachen.',
    },
    utility: {
      it: 'Fondamentale per doppiaggio, audiolibri, podcast e voci fuori campo professionali.',
      en: 'Essential for dubbing, audiobooks, podcasts, and professional voiceovers.',
      es: 'Esencial para doblaje, audiolibros, podcasts y locuciones profesionales.',
      fr: 'Essentiel pour le doublage, les livres audio, les podcasts et voix off.',
      de: 'Unverzichtbar für Synchronisation, Hörbücher und professionelle Voiceovers.',
    },
    samplePrompt: {
      it: 'Voce calda e profonda che racconta una misteriosa storia di fantascienza',
      en: 'Warm, deep voice narrating a mysterious science fiction story',
      es: 'Voz cálida y profunda narrando una misteriosa historia de ciencia ficción',
      fr: 'Voix chaleureuse et profonde racontant une histoire de science-fiction',
      de: 'Warme, tiefe Stimme, die eine mysteriöse Science-Fiction-Geschichte erzählt',
    },
    keywords: ['voce', 'elevenlabs', 'audio', 'tts', 'podcast', 'clonazione'],
  },
  {
    id: 'descript',
    name: 'Descript',
    category: 'Voce & Audio',
    badge: 'Editing Audio/Video',
    imageUrl: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://www.descript.com',
    rating: 4.8,
    description: {
      it: 'Editor audio e video basato sul testo trascritto con correzione vocale AI.',
      en: 'Text-based audio and video editor with AI voice correction.',
      es: 'Editor de audio y video basado en texto con corrección de voz por IA.',
      fr: 'Éditeur audio et vidéo basé sur le texte avec correction vocale IA.',
      de: 'Textbasierter Audio- und Videoeditor mit KI-Sprachkorrektur.',
    },
    utility: {
      it: 'Permette di tagliare un podcast o un video semplicemente cancellando le parole nel testo.',
      en: 'Allows editing a podcast or video simply by deleting words in the transcript.',
      es: 'Permite editar podcasts o videos borrando palabras en el texto.',
      fr: 'Permet de monter un podcast en supprimant des mots dans le texte.',
      de: 'Ermöglicht das Bearbeiten von Podcasts durch Löschen von Text.',
    },
    samplePrompt: {
      it: 'Rimuovi tutti i riempitivi ("ehm", "mmm") e correggi l\'audio del microfono',
      en: 'Remove all filler words ("um", "uh") and enhance microphone audio',
      es: 'Elimina todas las muletillas y mejora el audio del micrófono',
      fr: 'Supprimez tous les tics de langage et améliorez le son du micro',
      de: 'Füllwörter entfernen und Mikrofon-Audio verbessern',
    },
    keywords: ['descript', 'audio', 'podcast', 'editing', 'trascrizione'],
  },

  // --- Siti & App ---
  {
    id: 'lovable',
    name: 'Lovable.dev',
    category: 'Siti & App',
    badge: 'Full-Stack React',
    isEmerging: true,
    isSponsored: true,
    pricingPlan: 'freemium',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://lovable.dev',
    rating: 4.9,
    description: {
      it: 'Crea app web complete con React, Tailwind e Supabase solo descrivendole.',
      en: 'Build complete web apps with React, Tailwind, and Supabase just by describing them.',
      es: 'Crea aplicaciones web completas con React, Tailwind y Supabase.',
      fr: 'Créez des applications web complètes avec React, Tailwind et Supabase.',
      de: 'Erstellen Sie komplette Web-Apps mit React, Tailwind und Supabase.',
    },
    utility: {
      it: 'Rivoluzionario per startup e developer che vogliono prototipare in ore anziché settimane.',
      en: 'Revolutionary for startups and developers wanting to prototype in hours.',
      es: 'Revolucionario para startups y desarrolladores que desean prototipar en horas.',
      fr: 'Révolutionnaire pour les startups et développeurs souhaitant prototyper.',
      de: 'Revolutionär für Start-ups und Entwickler, die in Stunden prototypsieren möchten.',
    },
    samplePrompt: {
      it: 'Crea una piattaforma SaaS di gestione progetti con Kanban board e autenticazione',
      en: 'Create a project management SaaS platform with a Kanban board and auth',
      es: 'Crea una plataforma SaaS de gestión de proyectos con tablero Kanban',
      fr: 'Créez une plateforme SaaS de gestion de projets avec tableau Kanban',
      de: 'Erstellen Sie eine Projektmanagement-SaaS-Plattform mit Kanban-Board',
    },
    keywords: ['lovable', 'siti', 'react', 'web', 'app', 'tailwind', 'frontend'],
  },
  {
    id: 'bolt-new',
    name: 'Bolt.new',
    category: 'Siti & App',
    badge: 'StackBlitz WebContainer',
    isEmerging: true,
    imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://bolt.new',
    rating: 4.9,
    description: {
      it: 'Ambiente di sviluppo full-stack nel browser alimentato da AI e WebContainers.',
      en: 'Full-stack development environment in the browser powered by AI and WebContainers.',
      es: 'Entorno de desarrollo full-stack en el navegador impulsado por IA.',
      fr: 'Environnement de développement full-stack dans le navigateur propulsé par l\'IA.',
      de: 'Full-Stack-Entwicklungsumgebung im Browser, angetrieben von KI.',
    },
    utility: {
      it: 'Esegue codice Node.js, installa pacchetti npm e crea app web interattive all\'istante.',
      en: 'Runs Node.js code, installs npm packages, and builds interactive apps instantly.',
      es: 'Ejecuta código Node.js, instala paquetes npm y crea apps interactivas.',
      fr: 'Exécute du code Node.js, installe des packages npm et crée des apps.',
      de: 'Führt Node.js-Code aus, installiert npm-Pakete und erstellt interaktive Apps.',
    },
    samplePrompt: {
      it: 'Crea un videogioco arcade in pixel art giocabile direttamente nel browser',
      en: 'Build an arcade pixel art video game playable directly in the browser',
      es: 'Construye un videojuego arcade pixel art jugable en el navegador',
      fr: 'Créez un jeu vidéo arcade en pixel art jouable directement dans le navigateur',
      de: 'Erstellen Sie ein Arcade-Pixel-Art-Videospiel direkt im Browser',
    },
    keywords: ['bolt', 'fullstack', 'nodejs', 'webcontainer', 'code', 'app'],
  },
  {
    id: 'v0-dev',
    name: 'v0 by Vercel',
    category: 'Siti & App',
    badge: 'UI Generativa',
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://v.dev',
    rating: 4.9,
    description: {
      it: 'Generatore di componenti UI in React e Tailwind CSS creato da Vercel.',
      en: 'React and Tailwind CSS UI component generator created by Vercel.',
      es: 'Generador de componentes UI en React y Tailwind CSS creado por Vercel.',
      fr: 'Générateur de composants UI en React et Tailwind CSS créé par Vercel.',
      de: 'React- und Tailwind CSS UI-Komponentengenerator von Vercel.',
    },
    utility: {
      it: 'Crea interfacce utente straordinarie con copia-incolla del codice.',
      en: 'Creates stunning user interfaces with copy-pasteable code.',
      es: 'Crea interfaces de usuario impresionantes con código listo para copiar.',
      fr: 'Créez des interfaces utilisateur époustouflantes avec du code copiable.',
      de: 'Erstellt atemberaubende Benutzeroberflächen mit kopierbarem Code.',
    },
    samplePrompt: {
      it: 'Crea una sezione pricing a 3 colonne con effettoglassmorphism e badge "Popolare"',
      en: 'Create a 3-column pricing section with glassmorphism effect and "Popular" badge',
      es: 'Crea una sección de precios de 3 columnas con efecto glassmorphism',
      fr: 'Créez une section de tarification à 3 colonnes avec effet glassmorphism',
      de: 'Erstellen Sie einen 3-Spalten-Preisabschnitt mit Glassmorphism-Effekt',
    },
    keywords: ['v0', 'vercel', 'ui', 'react', 'tailwind', 'components'],
  },

  // --- Immagini & Design ---
  {
    id: 'midjourney',
    name: 'Midjourney v6',
    category: 'Immagini & Design',
    badge: 'Arte & Fotorealismo',
    imageUrl: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://www.midjourney.com',
    rating: 5.0,
    description: {
      it: 'Il punto di riferimento assoluto per la generazione di immagini artistiche e foto.',
      en: 'The absolute benchmark for generating artistic images and photographs.',
      es: 'El punto de referencia absoluto para generar imágenes artísticas y fotos.',
      fr: 'La référence absolue pour la génération d\'images artistiques et photos.',
      de: 'Der absolute Maßstab für die Generierung künstlerischer Bilder und Fotos.',
    },
    utility: {
      it: 'Utilizzato da artisti, designer e agenzie pubblicitarie per concept di altissimo livello.',
      en: 'Used by artists, designers, and ad agencies for top-tier concepts.',
      es: 'Utilizado por artistas, diseñadores y agencias para conceptos de alto nivel.',
      fr: 'Utilisé par les artistes et agences pour des concepts de premier ordre.',
      de: 'Wird von Künstlern und Agenturen für erstklassige Konzepte verwendet.',
    },
    samplePrompt: {
      it: 'Ritratto cinematografico di una donna cyberpunk con neon riflessi negli occhi, 8k',
      en: 'Cinematic portrait of a cyberpunk woman with neon reflections in eyes, 8k',
      es: 'Retrato cinematográfico de una mujer cyberpunk con reflejos de neón',
      fr: 'Portrait cinématographique d\'une femme cyberpunk avec reflets néon',
      de: 'Kinoreifes Porträt einer Cyberpunk-Frau mit Neonreflexionen',
    },
    keywords: ['midjourney', 'immagini', 'arte', 'fotorealismo', 'design'],
  },
  {
    id: 'flux-dev',
    name: 'Flux.1 by Black Forest Labs',
    category: 'Immagini & Design',
    badge: 'Testo & Dettagli',
    isEmerging: true,
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://blackforestlabs.ai',
    rating: 4.9,
    description: {
      it: 'Modello open weight avanzatissimo con capacità straordinarie di rendering del testo.',
      en: 'Advanced open weight model with extraordinary text rendering capabilities.',
      es: 'Modelo de código abierto avanzado con gran capacidad de renderizado de texto.',
      fr: 'Modèle open weight avancé avec des capacités de rendu de texte extraordinaires.',
      de: 'Fortschrittliches Open-Weight-Modell mit außergewöhnlichem Text-Rendering.',
    },
    utility: {
      it: 'Perfetto per cartelli, poster, loghi e immagini con scritte perfettamente leggibili.',
      en: 'Perfect for signs, posters, logos, and images with perfectly legible text.',
      es: 'Perfecto para carteles, pósters, logotipos e imágenes con texto legible.',
      fr: 'Parfait pour les affiches, logos et images avec un texte parfaitement lisible.',
      de: 'Perfekt für Schildern, Poster, Logos und Bilder mit lesbarem Text.',
    },
    samplePrompt: {
      it: 'Insegna al neon luminosa con la scritta "OPEN 24H" su una caffetteria parigina',
      en: 'Glowing neon sign reading "OPEN 24H" on a cozy Parisian cafe',
      es: 'Letrero de neón brillante con el texto "OPEN 24H" en un café parisino',
      fr: 'Enseigne au néon lumineuse avec le texte "OPEN 24H" sur un café parisien',
      de: 'Leuchtendes Neonschild mit der Aufschrift "OPEN 24H" an einem Pariser Café',
    },
    keywords: ['flux', 'immagini', 'testo', 'grafica', 'logo'],
  },
  {
    id: 'ideogram',
    name: 'Ideogram 2.0',
    category: 'Immagini & Design',
    badge: 'Tipografia & Poster',
    imageUrl: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://ideogram.ai',
    rating: 4.9,
    description: {
      it: 'Specializzato nella creazione di poster, tipografia creativa e design grafico.',
      en: 'Specialized in creating posters, creative typography, and graphic design.',
      es: 'Especializado en la creación de pósters, tipografía creativa y diseño.',
      fr: 'Spécialisé dans la création d\'affiches, typographie et design graphique.',
      de: 'Spezialisiert auf Plakate, kreative Typografie und Grafikdesign.',
    },
    utility: {
      it: 'Crea copertine di libri, magliette e grafiche social con scritte impeccabili.',
      en: 'Creates book covers, t-shirts, and social graphics with flawless typography.',
      es: 'Crea portadas de libros, camisetas y gráficos para redes sociales.',
      fr: 'Crée des couvertures de livres, t-shirts et visuels réseaux sociaux.',
      de: 'Erstellt Buchumschläge, T-Shirts und Social-Media-Grafiken.',
    },
    samplePrompt: {
      it: 'T-shirt vintage con teschio e scritta "FUTURE IS NOW" in stile retro',
      en: 'Vintage t-shirt design with a skull and "FUTURE IS NOW" retro typography',
      es: 'Diseño de camiseta vintage con calavera y tipografía retro',
      fr: 'Design de t-shirt vintage avec crâne et typographie rétro',
      de: 'Vintage-T-Shirt-Design mit Totenkopf und Retro-Typografie',
    },
    keywords: ['ideogram', 'poster', 'tipografia', 'design', 'grafica'],
  },
  {
    id: 'recraft-ai',
    name: 'Recraft.ai',
    category: 'Immagini & Design',
    badge: 'Vettoriali & Brand Kit',
    isEmerging: true,
    imageUrl: 'https://images.unsplash.com/photo-1626544827763-d516dce335e2?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://www.recraft.ai',
    rating: 4.8,
    description: {
      it: 'Crea grafica vettoriale pulita, SVG, icone e brand kit coordinati.',
      en: 'Creates clean vector graphics, SVGs, icons, and coordinated brand kits.',
      es: 'Crea gráficos vectoriales limpios, SVG, iconos y kits de marca.',
      fr: 'Crée des graphiques vectoriels propres, SVG, icônes et kits de marque.',
      de: 'Erstellt saubere Vektorgrafiken, SVGs, Icons und koordinierte Brand Kits.',
    },
    utility: {
      it: 'Essenziale per designer UI/UX che necessitano di file vettoriali scalabili reali.',
      en: 'Essential for UI/UX designers needing real scalable vector files.',
      es: 'Esencial para diseñadores UI/UX que necesitan archivos vectoriales.',
      fr: 'Essentiel pour les designers UI/UX ayant besoin de vecteurs.',
      de: 'Unverzichtbar für UI/UX-Designer, die skalierbare Vektoren benötigen.',
    },
    samplePrompt: {
      it: 'Set di 9 icone minimaliste in stile flat per una app di finanza',
      en: 'Set of 9 minimalist flat style icons for a finance mobile app',
      es: 'Conjunto de 9 iconos minimalistas estilo plano para una app de finanzas',
      fr: 'Set de 9 icônes minimalistes style flat pour une appli financière',
      de: 'Set aus 9 minimalistischen Flat-Style-Icons für eine Finanz-App',
    },
    keywords: ['recraft', 'vettoriale', 'svg', 'icone', 'design'],
  },

  // --- Scrittura & SEO ---
  {
    id: 'jasper-ai',
    name: 'Jasper AI',
    category: 'Scrittura & SEO',
    badge: 'Copywriting Aziendale',
    imageUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://www.jasper.ai',
    rating: 4.8,
    description: {
      it: 'Piattaforma di intelligenza artificiale per copywriter, blog post e campagne pubblicitarie.',
      en: 'AI platform for copywriters, blog posts, and advertising campaigns.',
      es: 'Plataforma de inteligencia artificial para redactoros, blogs y campañas.',
      fr: 'Plateforme d\'intelligence artificiale pour rédacteurs et campagnes publicitaires.',
      de: 'KI-Plattform für Copywriter, Blog-Posts und Werbekampagnen.',
    },
    utility: {
      it: 'Mantiene il tono di voce del brand in ogni contenuto testuale generato.',
      en: 'Maintains brand tone of voice across all generated text content.',
      es: 'Mantiene el tono de voz de la marca en todo el contenido generado.',
      fr: 'Maintient le ton de la marque dans tout le contenu texte généré.',
      de: 'Behält den Tonfall der Marke in allen generierten Texten bei.',
    },
    samplePrompt: {
      it: 'Scrivi un articolo blog SEO da 1500 parole sulle tendenze del marketing digitale',
      en: 'Write a 1500-word SEO blog article about digital marketing trends',
      es: 'Escribe un artículo de blog SEO de 1500 palabras sobre marketing digital',
      fr: 'Rédigez un article de blog SEO de 1500 mots sur le marketing digital',
      de: 'Schreiben Sie einen 1500-wörter-SEO-Blogartikel über digitales Marketing',
    },
    keywords: ['scrittura', 'seo', 'copywriting', 'jasper', 'blog', 'testo'],
  },
  {
    id: 'copy-ai',
    name: 'Copy.ai',
    category: 'Scrittura & SEO',
    badge: 'Marketing & Sales',
    isFree: true,
    imageUrl: 'https://images.unsplash.com/photo-1542744094-3a31243364d0?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://www.copy.ai',
    rating: 4.7,
    description: {
      it: 'Generatore di testi per email marketing, social media e funnel di vendita.',
      en: 'Text generator for email marketing, social media, and sales funnels.',
      es: 'Generador de textos para email marketing, redes sociales y embudos.',
      fr: 'Générateur de textes pour email marketing et réseaux sociaux.',
      de: 'Textgenerator für E-Mail-Marketing und Social Media.',
    },
    utility: {
      it: 'Crea sequenze di email di vendita efficaci in pochi secondi.',
      en: 'Creates high-converting sales email sequences in seconds.',
      es: 'Crea secuencias de correos de ventas de alta conversión en segundos.',
      fr: 'Crée des séquences d\'e-mails de vente efficaces en quelques secondes.',
      de: 'Erstellt hochkonvertierende E-Mail-Verkaufskampagnen in Sekundenschnelle.',
    },
    samplePrompt: {
      it: 'Crea una sequenza di 3 email di benvenuto per un nuovo cliente iscritto',
      en: 'Create a 3-email welcome sequence for a newly subscribed customer',
      es: 'Crea una secuencia de 3 correos de bienvenida para un cliente',
      fr: 'Créez une séquence de 3 e-mails de bienvenue pour un client',
      de: 'Erstellen Sie eine Willkommens-E-Mail-Sequenz aus 3 E-Mails',
    },
    keywords: ['copy', 'email', 'marketing', 'sales', 'funnel', 'testo'],
  },

  // --- Musica ---
  {
    id: 'suno-ai',
    name: 'Suno AI v3.5',
    category: 'Musica',
    badge: 'Canzoni Complete',
    isFree: true,
    isSponsored: true,
    pricingPlan: 'free',
    imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://suno.com',
    rating: 4.9,
    description: {
      it: 'Genera canzoni complete con voce, testi e strumentale di qualsiasi genere.',
      en: 'Generates complete songs with vocals, lyrics, and instruments in any genre.',
      es: 'Genera canciones completas con voz, letra e instrumental de cualquier género.',
      fr: 'Génère des chansons complètes avec voix, paroles et instrumentaux.',
      de: 'Generiert komplette Songs mit Gesang, Text und Instrumenten in jedem Genre.',
    },
    utility: {
      it: 'Perfetto per jingle pubblicitari, sigle TikTok e produzioni musicali.',
      en: 'Perfect for commercial jingles, TikTok themes, and music production.',
      es: 'Perfecto para jingles comerciales, temas de TikTok y producción musical.',
      fr: 'Parfait pour les jingles publicitaires et la production musicale.',
      de: 'Perfekt für Werbejingles, TikTok-Themen und Musikproduktion.',
    },
    samplePrompt: {
      it: 'Brano indie rock energetico con chitarre distorte e voce maschile orecchiabile',
      en: 'Energetic indie rock song with distorted guitars and catchy male vocals',
      es: 'Canción de indie rock enérgica con guitarras distorsionadas y voz masculina',
      fr: 'Chanson indie rock énergique avec guitares saturées et voix masculine',
      de: 'Energetischer Indie-Rock-Song mit verzerrten Gitarren und Gesang',
    },
    keywords: ['suno', 'musica', 'canzoni', 'audio', 'brano'],
  },
  {
    id: 'udio-ai',
    name: 'Udio',
    category: 'Musica',
    badge: 'Audio Hi-Fi',
    imageUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://www.udio.com',
    rating: 4.8,
    description: {
      it: 'Piattaforma di creazione musicale con qualità audio Hi-Fi e mixaggio professionale.',
      en: 'Music creation platform featuring Hi-Fi audio quality and professional mixing.',
      es: 'Plataforma de creación musical con calidad de audio Hi-Fi y mezcla.',
      fr: 'Plateforme de création musicale avec qualité audio Hi-Fi et mixage.',
      de: 'Musikschöpfungsplattform mit Hi-Fi-Audioqualität und professionellem Mix.',
    },
    utility: {
      it: 'Consente di estendere brani, aggiungere cori e perfezionare la produzione sonora.',
      en: 'Allows extending tracks, adding backing vocals, and refining sound production.',
      es: 'Permite extender pistas, agregar coros y perfeccionar la producción.',
      fr: 'Permet d\'étendre des morceaux et d\'ajouter des chœurs.',
      de: 'Ermöglicht das Erweitern von Tracks und das Hinzufügen von Chören.',
    },
    samplePrompt: {
      it: 'Traccia jazz lounge rilassante con sassofono soffice e pianoforte notturno',
      en: 'Relaxing jazz lounge track with soft saxophone and late-night piano',
      es: 'Pista de jazz lounge relajante con saxofón suave y piano nocturno',
      fr: 'Morceau de jazz lounge relaxant avec saxophone doux et piano de nuit',
      de: 'Entspannender Jazz-Lounge-Track mit sanftem Saxophon und Klavier',
    },
    keywords: ['udio', 'musica', 'audio', 'hifi', 'jazz'],
  },

  // --- Coding & Agenti ---
  {
    id: 'cursor-ai',
    name: 'Cursor AI',
    category: 'Coding & Agenti',
    badge: 'IDE con AI',
    isEmerging: true,
    imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://www.cursor.com',
    rating: 5.0,
    description: {
      it: 'L\'editor di codice definitivo basato su VS Code con intelligenza artificiale integrata.',
      en: 'The ultimate VS Code-based code editor with built-in artificial intelligence.',
      es: 'El editor de código definitivo basado en VS Code con IA integrada.',
      fr: 'L\'éditeur de code ultime basé sur VS Code avec IA intégrée.',
      de: 'Der ultimative VS Code-basierte Code-Editor mit integrierter KI.',
    },
    utility: {
      it: 'Permette di scrivere, refattorizzare e correggere interi progetti multi-file in un attimo.',
      en: 'Allows writing, refactoring, and fixing entire multi-file projects instantly.',
      es: 'Permite escribir, refactorizar y corregir proyectos completos al instante.',
      fr: 'Permet d\'écrire, refactoriser et corriger des projets multi-fichiers.',
      de: 'Ermöglicht das Schreiben und Refactoring ganzer Multi-File-Projekte.',
    },
    samplePrompt: {
      it: 'Refattorizza questo componente React per renderlo ottimizzato e accessibile (a11y)',
      en: 'Refactor this React component to make it optimized and accessible (a11y)',
      es: 'Refactoriza este componente React para optimizarlo y hacerlo accesible',
      fr: 'Refactorisez ce composant React pour le rendre optimisé et accessible',
      de: 'Refactorn Sie diese React-Komponente für optimale Barrierefreiheit',
    },
    keywords: ['cursor', 'ide', 'vscode', 'coding', 'developer', 'agenti'],
  },
  {
    id: 'replit-agent',
    name: 'Replit Agent',
    category: 'Coding & Agenti',
    badge: 'Agente Autonomo',
    isEmerging: true,
    imageUrl: 'https://images.unsplash.com/photo-1618401471353-b98aedd04e11?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://replit.com',
    rating: 4.8,
    description: {
      it: 'Agente autonomo in grado di pianificare, scrivere e deployare applicazioni da zero.',
      en: 'Autonomous agent capable of planning, writing, and deploying applications from scratch.',
      es: 'Agente autónomo capaz de planificar, escribir y desplegar aplicaciones.',
      fr: 'Agent autonome capable de planifier, rédiger et déployer des applications.',
      de: 'Autonomer Agent, der Anwendungen von Grund auf plant und bereitstellt.',
    },
    utility: {
      it: 'Crea software funzionante e lo pubblica online senza che tu debba toccare codice.',
      en: 'Builds working software and publishes it online without touching code.',
      es: 'Construye software funcional y lo publica en línea sin tocar código.',
      fr: 'Crée des logiciels fonctionnels et les publie sans coder.',
      de: 'Erstellt funktionierende Software und veröffentlicht sie online.',
    },
    samplePrompt: {
      it: 'Crea un\'applicazione di gestione inventario con database e login utenti',
      en: 'Build an inventory management application with a database and user login',
      es: 'Crea una aplicación de gestión de inventario con base de datos y login',
      fr: 'Créez une application de gestion des stocks avec base de données',
      de: 'Erstellen Sie eine Bestandsverwaltungs-App mit Datenbank',
    },
    keywords: ['replit', 'agenti', 'autonomous', 'coding', 'deploy'],
  },

  // --- Tool Emergenti ---
  {
    id: 'perplexity',
    name: 'Perplexity AI',
    category: 'Tool Emergenti',
    badge: 'Ricerca Web',
    isFree: true,
    imageUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://www.perplexity.ai',
    rating: 4.9,
    description: {
      it: 'Motore di ricerca conversazionale con citazioni in tempo reale e sintesi web.',
      en: 'Conversational search engine with real-time web citations and synthesis.',
      es: 'Motor de búsqueda conversacional con citas web en tiempo real.',
      fr: 'Moteur de recherche conversationnel avec citations web en temps réel.',
      de: 'Konversations-Suchmaschine mit Echtzeit-Web-Zitaten und Synthese.',
    },
    utility: {
      it: 'Sostituisce Google per ricerche approfondite, notizie aggiornate e fact-checking.',
      en: 'Replaces Google for in-depth research, up-to-date news, and fact-checking.',
      es: 'Reemplaza a Google para investigaciones profundas y verificación de hechos.',
      fr: 'Remplace Google pour des recherches approfondies et la vérification.',
      de: 'Ersetzt Google für tiefgehende Recherchen und Faktenchecks.',
    },
    samplePrompt: {
      it: 'Quali sono le ultime novità e breakthrough nell\'intelligenza artificiale nel 2026?',
      en: 'What are the latest news and breakthroughs in artificial intelligence in 2026?',
      es: '¿Cuáles son las últimas novedades y avances en inteligencia artificial en 2026?',
      fr: 'Quelles sont les dernières actualités et avancées en IA en 2026 ?',
      de: 'Was sind die neuesten Nachrichten und Durchbrüche in der KI im Jahr 2026?',
    },
    keywords: ['perplexity', 'ricerca', 'web', 'search', 'notizie'],
  },
  {
    id: 'notebooklm',
    name: 'NotebookLM by Google',
    category: 'Tool Emergenti',
    badge: 'Audio Overview',
    isFree: true,
    imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://notebooklm.google.com',
    rating: 4.9,
    description: {
      it: 'Assistente di ricerca intelligente basato sui tuoi documenti con podcast audio generato.',
      en: 'Smart research assistant based on your documents with generated audio podcasts.',
      es: 'Asistente de investigación inteligente basado en tus documentos.',
      fr: 'Assistant de recherche intelligent basé sur vos documents.',
      de: 'Intelligenter Forschungsassistent basierend auf Ihren Dokumenten.',
    },
    utility: {
      it: 'Carica PDF o appunti e ascolta una discussione audio realistica generata sull\'argomento.',
      en: 'Upload PDFs or notes and listen to a realistic audio discussion generated about them.',
      es: 'Sube PDFs o notas y escucha una discusión de audio realista generada.',
      fr: 'Téléchargez des PDF ou notes et écoutez une discussion audio réaliste.',
      de: 'Laden Sie PDFs oder Notizen hoch und hören Sie eine realistische Audiodiskussion.',
    },
    samplePrompt: {
      it: 'Analizza questo documento PDF di 50 pagine e riassumimi i punti chiave',
      en: 'Analyze this 50-page PDF document and summarize the key points',
      es: 'Analiza este documento PDF de 50 páginas y resume los puntos clave',
      fr: 'Analysez ce document PDF de 50 pages et résumez les points clés',
      de: 'Analysieren Sie dieses 50-seitige PDF-Dokument und fassen Sie zusammen',
    },
    keywords: ['notebooklm', 'google', 'pdf', 'audio', 'podcast', 'ricerca'],
  },
  {
    id: 'opus-clip',
    name: 'Opus Clip',
    category: 'Tool Emergenti',
    badge: 'Clip Virali',
    imageUrl: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://www.opus.pro',
    rating: 4.8,
    description: {
      it: 'Trasforma lunghi video in decine di clip virali per TikTok, Reels e Shorts con un clic.',
      en: 'Turns long videos into dozens of viral clips for TikTok, Reels, and Shorts in one click.',
      es: 'Convierte videos largos en docenas de clips virales para TikTok y Reels.',
      fr: 'Transforme de longues vidéos en dizaines de clips viraux pour TikTok et Reels.',
      de: 'Verwandelt lange Videos mit einem Klick in Dutzende virale Clips.',
    },
    utility: {
      it: 'Estrae i momenti più interessanti da interviste o podcast e li formatta in verticale.',
      en: 'Extracts the most engaging moments from podcasts and formats them vertically.',
      es: 'Extrae los momentos más atractivos de podcasts y los formatea verticalmente.',
      fr: 'Extrait les moments les plus captivants de podcasts et les formate en vertical.',
      de: 'Extrahiert die spannendsten Momente aus Podcasts und formatiert sie vertikal.',
    },
    samplePrompt: {
      it: 'Estrai i 5 momenti più virali da questo video di 2 ore e aggiungi i sottotitoli',
      en: 'Extract the 5 most viral moments from this 2-hour video and add captions',
      es: 'Extrae los 5 momentos más virales de este video y añade subtítulos',
      fr: 'Extrayez les 5 moments les plus viraux de cette vidéo et ajoutez des sous-titres',
      de: 'Extrahieren Sie die 5 viralsten Momente aus diesem Video und fügen Sie Untertitel hinzu',
    },
    keywords: ['opus', 'clip', 'tiktok', 'reels', 'shorts', 'virale'],
  },
  {
    id: 'roomgpt',
    name: 'RoomGPT',
    category: '🏠 Arredamento & Moda',
    badge: 'Arredamento AI',
    isEmerging: true,
    imageUrl: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://www.roomgpt.io',
    rating: 4.9,
    description: {
      it: 'Arreda e ridisegna qualsiasi stanza di casa in stile moderno, cyberpunk o lusso in 10 secondi.',
      en: 'Redesign and furnish any room in modern, cyberpunk, or luxury style in 10 seconds.',
      es: 'Rediseña y amuebla cualquier habitación en estilo moderno, cyberpunk o lujo en 10 segundos.',
      fr: 'Redécorez et meublez n\'importe quelle pièce en style moderne ou cyberpunk en 10 secondes.',
      de: 'Gestalten Sie jeden Raum in 10 Sekunden in modernen, Cyberpunk- oder Luxus-Stil um.',
    },
    utility: {
      it: 'Ideale per ristrutturazioni virtuali e idee di design d\'interni senza architetto.',
      en: 'Ideal for virtual renovations and interior design concepts without an architect.',
      es: 'Ideal para renovaciones virtuales y conceptos de diseño de interiores.',
      fr: 'Idéal pour les rénovations virtuelles et le design d\'intérieur.',
      de: 'Ideal für virtuelle Renovierungen und Innenarchitekturkonzepte.',
    },
    samplePrompt: {
      it: 'Trasforma questo soggiorno vuoto in un salotto di lusso in stile cyberpunk con luci neon',
      en: 'Transform this empty living room into a luxury cyberpunk style lounge with neon lighting',
      es: 'Transforma esta sala vacía en un salón de lujo estilo cyberpunk',
      fr: 'Transformez ce salon vide en salon de luxe de style cyberpunk',
      de: 'Verwandeln Sie dieses leere Wohnzimmer in eine Luxus-Cyberpunk-Lounge',
    },
    keywords: ['arredamento', 'casa', 'stanza', 'room', 'interior', 'design', 'arreda', 'habitación', 'muebles', 'chambre', 'décoration', 'zimmer', 'einrichten'],
  },
  {
    id: 'vmodel-ai',
    name: 'VModel AI',
    category: '🏠 Arredamento & Moda',
    badge: 'Modelli & Vestiti',
    isEmerging: true,
    imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://vmodel.ai',
    rating: 4.8,
    description: {
      it: 'Prova abiti e vestiti virtuali su foto di modelli realistici di qualsiasi etnia e taglia.',
      en: 'Try on virtual clothes and outfits on photos of realistic models of any ethnicity and size.',
      es: 'Prueba ropa y vestidos virtuales en fotos de modelos realistas de cualquier etnia.',
      fr: 'Essayez des vêtements virtuels sur des photos de modèles réalistes de toute ethnie.',
      de: 'Probieren Sie virtuelle Kleidung an Fotos realistischer Modelle aus.',
    },
    utility: {
      it: 'Fondamentale per brand di e-commerce di moda per mostrare vestiti senza sessioni fotografiche costose.',
      en: 'Essential for e-commerce fashion brands to showcase clothing without costly photo shoots.',
      es: 'Esencial para marcas de moda de comercio electrónico para mostrar ropa.',
      fr: 'Essentiel pour les marques de mode e-commerce pour présenter des vêtements.',
      de: 'Unverzichtbar für E-Commerce-Modemarken zur Präsentation von Kleidung.',
    },
    samplePrompt: {
      it: 'Mostra questa giacca di pelle nera indossata da una modella asiatica in un set urbano',
      en: 'Show this black leather jacket worn by an Asian model in an urban setting',
      es: 'Muestra esta chaqueta de cuero negra usada por una modelo asiática',
      fr: 'Montrez cette veste en cuir noire portée par un modèle asiatique',
      de: 'Zeigen Sie diese schwarze Lederjacke an einem asiatischen Model',
    },
    keywords: ['moda', 'vestiti', 'vestito', 'fashion', 'vmodel', 'modelli', 'virtuale', 'ropa', 'modelo', 'vetements', 'kleidung', 'outfit'],
  },
  {
    id: 'wonderplan',
    name: 'Wonderplan',
    category: '✈️ Viaggi & Vita Quotidiana',
    badge: 'Itinerari Viaggio',
    isEmerging: true,
    imageUrl: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://wonderplan.ai',
    rating: 4.9,
    description: {
      it: 'Crea itinerari di viaggio personalizzati giorno per giorno con budget stimato e attività.',
      en: 'Create customized day-by-day travel itineraries with estimated budgets and activities.',
      es: 'Crea itinerarios de viaje personalizados día a día con presupuesto estimado.',
      fr: 'Créez des itinéraires de voyage personnalisés jour par jour avec budget.',
      de: 'Erstellen Sie maßgeschneiderte Tag-für-Tag-Reisepläne mit geschätztem Budget.',
    },
    utility: {
      it: 'Pianifica vacanze perfette a Tokyo, Parigi o New York in un secondo con consigli locali.',
      en: 'Plan perfect vacations to Tokyo, Paris, or New York in a second with local tips.',
      es: 'Planifica vacaciones perfectas a Tokio, París o Nueva York en un segundo.',
      fr: 'Planifiez des vacances parfaites à Tokyo, Paris ou New York.',
      de: 'Planen Sie perfekte Urlaube in Tokio, Paris oder New York.',
    },
    samplePrompt: {
      it: 'Crea un itinerario di 5 giorni a Tokyo per una coppia con budget medio e focus sul cibo',
      en: 'Create a 5-day Tokyo itinerary for a couple with medium budget and food focus',
      es: 'Crea un itinerario de 5 días en Tokio para una pareja con presupuesto medio',
      fr: 'Créez un itinéraire de 5 jours à Tokyo pour un couple avec budget moyen',
      de: 'Erstellen Sie eine 5-tägige Reiseroute für Tokio für ein Paar',
    },
    keywords: ['viaggi', 'viaggio', 'itinerario', 'travel', 'trip', 'budget', 'vacanza', 'viaje', 'voyage', 'reise', 'tour'],
  },
  {
    id: 'chefgpt',
    name: 'ChefGPT',
    category: '✈️ Viaggi & Vita Quotidiana',
    badge: 'Ricette & Cucina',
    imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://www.chefgpt.xyz',
    rating: 4.8,
    description: {
      it: 'Fotografa o scrivi gli ingredienti che hai in frigo e inventa ricette gourmet personalizzate.',
      en: 'Photograph or list ingredients in your fridge and invent customized gourmet recipes.',
      es: 'Fotografía o escribe los ingredientes que tienes en la nevera y crea recetas gourmet.',
      fr: 'Photographiez ou listez les ingrédients de votre frigo et inventez des recettes.',
      de: 'Fotografieren oder listen Sie Zutaten im Kühlschrank auf und erfinden Sie Rezepte.',
    },
    utility: {
      it: 'Elimina gli sprechi alimentari e cucina piatti deliziosi con quello che hai già a casa.',
      en: 'Eliminate food waste and cook delicious dishes with what you already have at home.',
      es: 'Elimina el desperdicio de comida y cocina deliciosos platos.',
      fr: 'Éliminez le gaspillage alimentaire et cuisinez avec ce que vous avez.',
      de: 'Vermeiden Sie Lebensmittelverschwendung und kochen Sie mit dem, was da ist.',
    },
    samplePrompt: {
      it: 'Ho in frigo uova, spinaci, feta e pomodorini: suggeriscimi una cena veloce e salutare',
      en: 'I have eggs, spinach, feta, and cherry tomatoes in the fridge: suggest a quick dinner',
      es: 'Tengo huevos, espinacas, feta y tomates cherry: sugiere una cena rápida',
      fr: 'J\'ai des œufs, des épinards, de la feta et des tomates cerises au frigo',
      de: 'Ich habe Eier, Spinat, Feta und Kirschtomaten im Kühlschrank',
    },
    keywords: ['cucina', 'frigo', 'ricetta', 'ricette', 'chef', 'cibo', 'recipe', 'cooking', 'fridge', 'receta', 'cocina', 'recette', 'rezept', 'kochen'],
  },
  {
    id: 'plantin-picturethis',
    name: 'PlantIn / PictureThis',
    category: '✈️ Viaggi & Vita Quotidiana',
    badge: 'Piante & Animali',
    imageUrl: 'https://images.unsplash.com/photo-1463936575829-25148e1db1b8?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://picturethisai.com',
    rating: 4.9,
    description: {
      it: 'Riconosce istantaneamente qualsiasi pianta, fiore o animale da una foto e diagnostica malattie.',
      en: 'Instantly recognizes any plant, flower, or animal from a photo and diagnoses diseases.',
      es: 'Reconoce instantáneamente cualquier planta, flor o animal a partir de una foto.',
      fr: 'Reconnaît instantanément n\'importe quelle plante, fleur ou animal à partir d\'une photo.',
      de: 'Erkennt sofort jede Pflanze, Blume oder jedes Tier auf einem Foto.',
    },
    utility: {
      it: 'Perfetto per botanici, giardinieri e amanti della natura per curare le piante di casa.',
      en: 'Perfect for botanists, gardeners, and nature lovers to care for houseplants.',
      es: 'Perfecto para botánicos, jardineros y amantes de la naturaleza.',
      fr: 'Parfait pour les botanistes et jardiniers pour soigner les plantes.',
      de: 'Perfekt für Gärtner und Naturliebhaber zur Pflege von Zimmerpflanzen.',
    },
    samplePrompt: {
      it: 'Identifica questa pianta d\'appartamento con foglie gialle e dimmi come curarla',
      en: 'Identify this houseplant with yellow leaves and tell me how to treat it',
      es: 'Identifica esta planta de interior con hojas amarillas y dime cómo cuidarla',
      fr: 'Identifiez cette plante d\'intérieur aux feuilles jaunes et dites-moi comment l\'entretenir',
      de: 'Identifizieren Sie diese Zimmerpflanze mit gelben Blättern und sagen Sie mir, wie man sie pflegt',
    },
    keywords: ['pianta', 'piante', 'animale', 'animali', 'riconosce', 'foto', 'plant', 'animal', 'picturethis', 'planta', 'plante', 'pflanze', 'tier'],
  },
  {
    id: 'julius-ai',
    name: 'Julius AI',
    category: '📈 Business & Produttività',
    badge: 'Excel & Calcoli',
    isEmerging: true,
    imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80',
    affiliateUrl: 'https://julius.ai',
    rating: 4.9,
    description: {
      it: 'Analizza file Excel, CSV, Google Sheets, crea grafici e calcoli statistici complessi con l\'AI.',
      en: 'Analyzes Excel, CSV, Google Sheets files, creates charts and complex statistical calculations.',
      es: 'Analiza archivos Excel, CSV, Google Sheets, crea gráficos y cálculos estadísticos.',
      fr: 'Analyse des fichiers Excel, CSV, Google Sheets, crée des graphiques et calculs.',
      de: 'Analysiert Excel-, CSV-, Google Sheets-Dateien, erstellt Diagramme und Berechnungen.',
    },
    utility: {
      it: 'Indispensabile per analisti finanziari, marketer e studenti per elaborare dati in secondi.',
      en: 'Essential for financial analysts, marketers, and students to process data in seconds.',
      es: 'Esencial para analistas financieros, especialistas en marketing y estudiantes.',
      fr: 'Essentiel pour les analystes financiers et spécialistes marketing.',
      de: 'Unverzichtbar für Finanzanalysten und Vermarkter zur Datenverarbeitung.',
    },
    samplePrompt: {
      it: 'Analizza questo file CSV delle vendite trimestrali e crea un grafico di previsione per il prossimo anno',
      en: 'Analyze this quarterly sales CSV file and create a forecast chart for next year',
      es: 'Analiza este archivo CSV de ventas trimestrales y crea un gráfico de previsión',
      fr: 'Analysez ce fichier CSV des ventes trimestrielles et créez un graphique prévisionnel',
      de: 'Analysieren Sie diese CSV-Datei der Quartalsverkäufe und erstellen Sie ein Prognodiagramm',
    },
    keywords: ['excel', 'analisi', 'grafici', 'calcoli', 'julius', 'dati', 'data', 'analizar', 'grafico', 'analyse', 'tabelle'],
  }
];

export const USER_TOOLS_STORAGE_KEY = 'klybot_user_tools';
export const BOOSTED_TOOLS_STORAGE_KEY = 'klybot_boosted_tools';

export function getStoredUserTools(): DirectoryTool[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(USER_TOOLS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export function saveStoredUserTool(tool: DirectoryTool): void {
  if (typeof window === 'undefined') return;
  try {
    const existing = getStoredUserTools();
    const updated = [tool, ...existing.filter((t) => t.id !== tool.id)];
    localStorage.setItem(USER_TOOLS_STORAGE_KEY, JSON.stringify(updated));
  } catch (e) {
    console.warn('LocalStorage save tool error:', e);
  }
}

export function getBoostedToolIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(BOOSTED_TOOLS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export function setToolBoosted(toolId: string, isBoosted: boolean = true): void {
  if (typeof window === 'undefined') return;
  try {
    const set = new Set(getBoostedToolIds());
    if (isBoosted) set.add(toolId);
    else set.delete(toolId);
    localStorage.setItem(BOOSTED_TOOLS_STORAGE_KEY, JSON.stringify(Array.from(set)));
  } catch (e) {
    console.warn('LocalStorage save boost error:', e);
  }
}

export function sortWithSponsoredFirst(tools: DirectoryTool[]): DirectoryTool[] {
  return [...tools].sort((a, b) => {
    if (a.isSponsored && !b.isSponsored) return -1;
    if (!a.isSponsored && b.isSponsored) return 1;
    return b.rating - a.rating;
  });
}

export function getAllDirectoryTools(customTools: DirectoryTool[] = []): DirectoryTool[] {
  const storedUserTools = getStoredUserTools();
  const boostedIds = new Set(getBoostedToolIds());

  const map = new Map<string, DirectoryTool>();
  
  // 1. Base tools
  DIRECTORY_AI_TOOLS.forEach((t) => {
    map.set(t.id, {
      ...t,
      isSponsored: boostedIds.has(t.id) || t.isSponsored || false,
      pricingPlan: t.pricingPlan || (t.isFree ? 'free' : 'freemium'),
    });
  });

  // 2. Stored user tools
  storedUserTools.forEach((t) => {
    map.set(t.id, {
      ...t,
      isSponsored: boostedIds.has(t.id) || t.isSponsored || false,
      pricingPlan: t.pricingPlan || (t.isFree ? 'free' : 'freemium'),
    });
  });

  // 3. Runtime custom tools
  customTools.forEach((t) => {
    map.set(t.id, {
      ...t,
      isSponsored: boostedIds.has(t.id) || t.isSponsored || false,
      pricingPlan: t.pricingPlan || (t.isFree ? 'free' : 'freemium'),
    });
  });

  const all = Array.from(map.values());
  return sortWithSponsoredFirst(all);
}

export const INTENT_MAPPINGS: { words: string[]; toolIds: string[] }[] = [
  {
    words: ['canzone', 'musica', 'brano', 'melodia', 'cantare', 'beat', 'base', 'rap', 'song', 'music', 'track'],
    toolIds: ['suno-ai', 'udio-ai']
  },
  {
    words: ['voce', 'parlato', 'audio', 'doppiaggio', 'podcast', 'speaker', 'voice', 'speech'],
    toolIds: ['elevenlabs', 'descript']
  },
  {
    words: ['video', 'uomo', 'cammina', 'animato', 'animazione', 'cane', 'drago', 'fuoco', 'scena', '3d', 'movimento', 'clip', 'film', 'camminare', 'creatura', 'creature', 'effetto', 'effetti'],
    toolIds: ['kling-ai', 'google-veo', 'runway-gen3', 'luma-dream', 'hailuo-minimax']
  },
  {
    words: ['avatar', 'ugc', 'persona', 'parla', 'presenter', 'faccia', 'volto'],
    toolIds: ['heygen', 'synthesia', 'creatify']
  },
  {
    words: ['sito', 'app', 'landing', 'web', 'ecommerce', 'codice', 'interfaccia'],
    toolIds: ['lovable', 'bolt-new', 'v0-dev', 'cursor-ai']
  },
  {
    words: ['foto', 'immagine', 'profumo', 'prodotto', 'logo', 'grafica', 'disegno'],
    toolIds: ['flair-ai', 'pebblely', 'photoroom', 'midjourney', 'flux-dev', 'ideogram', 'recraft-ai']
  },
  {
    words: ['slide', 'presentazione', 'pdf', 'studio', 'riassunto', 'ricerca'],
    toolIds: ['gamma-app', 'napkin-ai', 'tome-app', 'perplexity', 'notebooklm']
  },
  {
    words: ['arredamento', 'casa', 'stanza', 'room', 'interior', 'design', 'arreda', 'moda', 'vestiti', 'vestito', 'fashion', 'vmodel', 'modelli', 'virtuale', 'ropa', 'modelo', 'vetements', 'kleidung', 'outfit'],
    toolIds: ['roomgpt', 'vmodel-ai']
  },
  {
    words: ['viaggi', 'viaggio', 'itinerario', 'travel', 'trip', 'budget', 'vacanza', 'viaje', 'voyage', 'reise', 'tour', 'cucina', 'frigo', 'ricetta', 'ricette', 'chef', 'cibo', 'recipe', 'cooking', 'fridge', 'receta', 'cocina', 'recette', 'rezept', 'kochen', 'pianta', 'piante', 'animale', 'animali', 'riconosce', 'plant', 'animal', 'picturethis'],
    toolIds: ['wonderplan', 'chefgpt', 'plantin-picturethis']
  },
  {
    words: ['excel', 'analisi', 'grafici', 'calcoli', 'julius', 'dati', 'data', 'analizar', 'grafico', 'analyse', 'tabelle', 'perplexity', 'ricerca', 'fonti', 'search', 'motore', 'informazioni'],
    toolIds: ['julius-ai', 'perplexity']
  }
];

export function getDynamicPrompt(tool: DirectoryTool, query: string, lang: string = 'it'): string {
  const cleanQuery = query.trim();
  if (!cleanQuery) return tool.samplePrompt[lang] || tool.samplePrompt.it || '';

  const cat = (tool.category || '').toLowerCase();
  if (cat.includes('video') || tool.id.includes('kling') || tool.id.includes('veo') || tool.id.includes('runway') || tool.id.includes('luma') || tool.id.includes('hailuo')) {
    return `Cinematic 3D animation: ${cleanQuery}, 4k ultra detailed, dramatic lighting, dynamic camera motion, photorealistic rendering`;
  }
  if (cat.includes('musica') || tool.id.includes('suno') || tool.id.includes('udio')) {
    return `Full song track inspired by "${cleanQuery}", professional mixing, catchy vocal melody, high fidelity audio`;
  }
  if (cat.includes('voce') || tool.id.includes('elevenlabs')) {
    return `Hyper-realistic voiceover reading: "${cleanQuery}", studio microphone quality, expressive emotion`;
  }
  if (cat.includes('siti') || cat.includes('coding') || tool.id.includes('lovable') || tool.id.includes('bolt')) {
    return `Build a responsive web application for: "${cleanQuery}" with React, Tailwind CSS, clean UI components`;
  }
  if (cat.includes('foto') || cat.includes('immagini') || tool.id.includes('midjourney') || tool.id.includes('flux') || tool.id.includes('ideogram')) {
    return `Commercial high-end visual art of "${cleanQuery}", 8k resolution, award-winning photography, flawless details`;
  }
  return `${tool.name} prompt optimized for "${cleanQuery}", professional grade, 4k`;
}

export function matchToolFilters(tool: DirectoryTool, priceFilter: string = 'all', modeFilter: string = 'all'): boolean {
  // Price filter
  if (priceFilter === 'free' && !(tool.pricingPlan === 'free' || tool.isFree)) return false;
  if (priceFilter === 'freemium' && tool.pricingPlan !== 'freemium') return false;
  if (priceFilter === 'paid' && tool.pricingPlan !== 'paid') return false;

  // Mode filter
  if (modeFilter === 'sponsored' && !tool.isSponsored) return false;
  if (modeFilter === 'emerging' && !tool.isEmerging) return false;

  const cat = (tool.category || '').toLowerCase();
  const kw = (tool.keywords || []).map(k => k.toLowerCase());

  if (modeFilter === 'video' && !cat.includes('video') && !kw.includes('video')) return false;
  if (modeFilter === 'ugc' && !cat.includes('avatar') && !kw.includes('ugc') && !kw.includes('tiktok') && !kw.includes('ads')) return false;
  if (modeFilter === 'music' && cat !== 'musica' && !kw.includes('musica') && !kw.includes('canzoni') && !kw.includes('brano')) return false;
  if (modeFilter === 'audio' && !cat.includes('voce') && !cat.includes('audio') && !kw.includes('voce') && !kw.includes('audio')) return false;
  if (modeFilter === 'web' && !cat.includes('siti') && !cat.includes('coding') && !kw.includes('web') && !kw.includes('app') && !kw.includes('react')) return false;
  if (modeFilter === 'photo' && !cat.includes('foto') && !cat.includes('immagini') && !kw.includes('foto') && !kw.includes('prodotto')) return false;
  if (modeFilter === 'study' && !cat.includes('slide') && tool.id !== 'notebooklm' && tool.id !== 'perplexity' && !kw.includes('slide') && !kw.includes('pdf')) return false;
  if (modeFilter === 'interior' && !cat.includes('arredamento') && !kw.includes('arredamento') && !kw.includes('moda') && !kw.includes('stanza') && !kw.includes('vestiti')) return false;
  if (modeFilter === 'travel' && !cat.includes('viaggi') && !kw.includes('viaggio') && !kw.includes('cucina') && !kw.includes('pianta') && !kw.includes('ricette')) return false;
  if (modeFilter === 'business' && !cat.includes('business') && !kw.includes('excel') && !kw.includes('julius') && !kw.includes('calcoli') && !kw.includes('analisi')) return false;

  return true;
}

export function findDirectoryTools(
  query: string,
  category: string = 'Tutti',
  priceFilter: string = 'all',
  modeFilter: string = 'all',
  customTools: DirectoryTool[] = []
): DirectoryTool[] {
  const allTools = getAllDirectoryTools(customTools);
  const q = query.toLowerCase().trim();

  let candidates = allTools.filter((tool) => {
    const matchesCategory = category === 'Tutti' || tool.category === category;
    const matchesPillFilters = matchToolFilters(tool, priceFilter, modeFilter);
    return matchesCategory && matchesPillFilters;
  });

  if (!q) {
    return sortWithSponsoredFirst(candidates).slice(0, 4);
  }

  const STOPWORDS = new Set([
    'devo', 'inventare', 'creare', 'fare', 'una', 'un', 'uno', 'con', 'per', 'ai', 'il', 'la', 'di', 'a', 'in', 'che',
    'voglio', 'mi', 'serve', 'gli', 'le', 'lo', 'ed', 'anche', 'della', 'del', 'degli', 'delle', 'da', 'su', 'sul', 'sulla',
    'e', 'o', 'ma', 'se', 'io', 'tu', 'lui', 'lei', 'noi', 'voi', 'loro', 'questo', 'questa', 'questi', 'queste',
    'come', 'dove', 'quando', 'perché', 'quale', 'quali', 'chi', 'non', 'più', 'molto', 'poco', 'tutto', 'tutti', 'tutta', 'tutte'
  ]);

  const rawTokens = q.split(/\W+/).filter(Boolean);
  const cleanTokens = rawTokens.filter(token => !STOPWORDS.has(token));

  const matchedIntentToolIds = new Set<string>();
  cleanTokens.forEach(token => {
    INTENT_MAPPINGS.forEach(mapping => {
      if (mapping.words.includes(token)) {
        mapping.toolIds.forEach(id => matchedIntentToolIds.add(id));
      }
    });
  });

  const scored = candidates.map((tool) => {
    let relevanceScore = 0;

    if (matchedIntentToolIds.has(tool.id)) {
      relevanceScore += 50;
    }

    const toolKeywords = (tool.keywords || []).map(k => k.toLowerCase());
    const toolName = tool.name.toLowerCase();
    const toolCategory = tool.category.toLowerCase();

    cleanTokens.forEach(token => {
      if (toolKeywords.includes(token)) {
        relevanceScore += 20;
      }
      if (toolName.split(/\W+/).includes(token)) {
        relevanceScore += 15;
      }
      if (toolCategory.split(/\W+/).includes(token)) {
        relevanceScore += 10;
      }
    });

    if (relevanceScore === 0) {
      cleanTokens.forEach(token => {
        if (toolKeywords.some(kw => kw.includes(token)) || toolName.includes(token)) {
          relevanceScore += 5;
        }
      });
    }

    let totalScore = relevanceScore;
    if (tool.isSponsored && relevanceScore > 0) {
      totalScore += 1000;
    }

    return { tool, score: totalScore };
  });

  scored.sort((a, b) => b.score - a.score);
  let matched = scored.filter(s => s.score > 0).map(s => s.tool);

  // Anti-zero fallback: guarantee at least 4 versatile top tools if matched < 4
  if (matched.length < 4) {
    const defaultVersatileIds = ['lovable', 'julius-ai', 'perplexity', 'gamma-app'];
    const fallbackTools = defaultVersatileIds
      .map(id => allTools.find(t => t.id === id))
      .filter(Boolean) as DirectoryTool[];

    const combined = [...matched, ...fallbackTools];
    const uniqueMap = new Map<string, DirectoryTool>();
    combined.forEach(t => uniqueMap.set(t.id, t));
    matched = Array.from(uniqueMap.values());
  }

  return matched.slice(0, 4);
}
