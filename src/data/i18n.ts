export type SupportedLanguage = 'it' | 'en' | 'es' | 'fr' | 'de' | 'pt' | 'ar' | 'zh' | 'ja' | 'hi' | 'ru';

export interface UIStringMap {
  title: string;
  subtitle: string;
  searchPlaceholder: string;
  quickPromptsTitle: string;
  copyPrompt: string;
  copied: string;
  openTool: string;
  directoryTitle: string;
  directorySubtitle: string;
  allCategories: string;
  searchToolsPlaceholder: string;
  practicalUtility: string;
  readyPrompt: string;
  loginText: string;
  goButton: string;
}

export const UI_TRANSLATIONS: Record<SupportedLanguage, UIStringMap> = {
  it: {
    title: 'Cosa vuoi creare oggi con l\'AI?',
    subtitle: 'Trova istantaneamente i migliori strumenti di intelligenza artificiale per video, voce, siti web, immagini e automazione.',
    searchPlaceholder: 'Descrivi cosa vuoi fare (es. video con uomo che cammina, clonare voce, creare app)...',
    quickPromptsTitle: '💡 Suggerimenti Rapidi',
    copyPrompt: 'Copia Prompt',
    copied: 'Copiato!',
    openTool: 'Apri Tool Ufficiale 🚀',
    directoryTitle: 'directory completa degli strumenti ai',
    directorySubtitle: 'Esplora oltre 30 generatori e piattaforme di intelligenza artificiale leader del web',
    allCategories: 'Tutti',
    searchToolsPlaceholder: 'Cerca tra tutti i tool...',
    practicalUtility: 'Utilità Pratica:',
    readyPrompt: 'Prompt Pronto:',
    loginText: 'Accedi / Registrati',
    goButton: 'Vai',
  },
  en: {
    title: 'What do you want to create today with AI?',
    subtitle: 'Instantly find the best artificial intelligence tools for video, voice, websites, images, and automation.',
    searchPlaceholder: 'Describe what you want to do (e.g., video of walking man, clone voice, build app)...',
    quickPromptsTitle: '💡 Quick Suggestions',
    copyPrompt: 'Copy Prompt',
    copied: 'Copied!',
    openTool: 'Open Official Tool 🚀',
    directoryTitle: 'complete ai tools directory',
    directorySubtitle: 'Explore over 30 leading AI generators and web platforms',
    allCategories: 'All',
    searchToolsPlaceholder: 'Search all tools...',
    practicalUtility: 'Practical Utility:',
    readyPrompt: 'Ready Prompt:',
    loginText: 'Sign In / Register',
    goButton: 'Go',
  },
  es: {
    title: '¿Qué quieres crear hoy con IA?',
    subtitle: 'Encuentra instantáneamente las mejores herramientas de inteligencia artificial para video, voz, web e imágenes.',
    searchPlaceholder: 'Describe lo que quieres hacer (ej. video de hombre caminando, clonar voz, crear app)...',
    quickPromptsTitle: '💡 Sugerencias Rápidas',
    copyPrompt: 'Copiar Prompt',
    copied: '¡Copiado!',
    openTool: 'Abrir Herramienta Oficial 🚀',
    directoryTitle: 'directorio completo de herramientas de ia',
    directorySubtitle: 'Explora más de 30 generadores y plataformas de IA líderes en la web',
    allCategories: 'Todos',
    searchToolsPlaceholder: 'Buscar herramientas...',
    practicalUtility: 'Utilidad Práctica:',
    readyPrompt: 'Prompt Listo:',
    loginText: 'Iniciar Sesión / Registro',
    goButton: 'Ir',
  },
  fr: {
    title: 'Que voulez-vous créer aujourd\'hui avec l\'IA ?',
    subtitle: 'Trouvez instantanément les meilleurs outils d\'intelligence artificielle pour la vidéo, la voix, le web et l\'image.',
    searchPlaceholder: 'Décrivez ce que vous voulez faire (ex. vidéo d\'homme qui marche, cloner voix, créer appli)...',
    quickPromptsTitle: '💡 Suggestions Rapides',
    copyPrompt: 'Copier le Prompt',
    copied: 'Copié !',
    openTool: 'Ouvrir l\'Outil Officiel 🚀',
    directoryTitle: 'annuaire complet des outils ia',
    directorySubtitle: 'Explorez plus de 30 générateurs et plateformes d\'intelligence artificielle de premier plan',
    allCategories: 'Tous',
    searchToolsPlaceholder: 'Rechercher parmi les outils...',
    practicalUtility: 'Utilité Pratique :',
    readyPrompt: 'Prompt Prêt :',
    loginText: 'Connexion / Inscription',
    goButton: 'Aller',
  },
  de: {
    title: 'Was möchten Sie heute mit KI erstellen?',
    subtitle: 'Finden Sie sofort die besten Künstliche-Intelligenz-Tools für Video, Stimme, Websites und Bilder.',
    searchPlaceholder: 'Beschreiben Sie Ihr Vorhaben (z.B. Video von gehendem Mann, Stimme klonen, App bauen)...',
    quickPromptsTitle: '💡 Schnelle Vorschläge',
    copyPrompt: 'Prompt Kopieren',
    copied: 'Kopiert!',
    openTool: 'Offizielles Tool Öffnen 🚀',
    directoryTitle: 'vollständiges ki-tools-verzeichnis',
    directorySubtitle: 'Entdecken Sie über 30 führende KI-Generatoren und Web-Plattformen',
    allCategories: 'Alle',
    searchToolsPlaceholder: 'Alle Tools durchsuchen...',
    practicalUtility: 'Praktischer Nutzen:',
    readyPrompt: 'Fertiger Prompt:',
    loginText: 'Anmelden / Registrieren',
    goButton: 'Los',
  },
  pt: {
    title: 'O que você quer criar hoje com IA?',
    subtitle: 'Encontre instantaneamente as melhores ferramentas de inteligência artificial para vídeo, voz, sites e imagens.',
    searchPlaceholder: 'Descreva o que deseja fazer (ex: vídeo de homem andando, clonar voz, criar app)...',
    quickPromptsTitle: '💡 Sugestões Rápidas',
    copyPrompt: 'Copiar Prompt',
    copied: 'Copiado!',
    openTool: 'Abrir Ferramenta Oficial 🚀',
    directoryTitle: 'diretório completo de ferramentas de ia',
    directorySubtitle: 'Explore mais de 30 geradores e plataformas de inteligência artificial líderes',
    allCategories: 'Todos',
    searchToolsPlaceholder: 'Pesquisar ferramentas...',
    practicalUtility: 'Utilidade Prática:',
    readyPrompt: 'Prompt Pronto:',
    loginText: 'Entrar / Registrar',
    goButton: 'Ir',
  },
  ar: {
    title: 'ماذا تريد أن تبني اليوم باستخدام الذكاء الاصطناعي؟',
    subtitle: 'اعثر فوراً على أفضل أدوات الذكاء الاصطناعي للفيديو، الصوتا، المواقع، والصور.',
    searchPlaceholder: 'صف ما تريد القيام به (مثال: فيديو لرجل يمشي، استنساخ صوت، إنشاء تطبيق)...',
    quickPromptsTitle: '💡 اقتراحات سريعة',
    copyPrompt: 'نسخ Prompt',
    copied: 'تم النسخ!',
    openTool: 'افتح الأداة الرسمية 🚀',
    directoryTitle: 'دليل أدوات الذكاء الاصطناعي الكامل',
    directorySubtitle: 'استكشف أكثر من 30 مولداً ومنصة ذكاء اصطناعي رائدة على الويب',
    allCategories: 'الكل',
    searchToolsPlaceholder: 'ابحث في جميع الأدوات...',
    practicalUtility: 'الفائدة العملية:',
    readyPrompt: 'Prompt جاهز:',
    loginText: 'تسجيل الدخول / التسجيل',
    goButton: 'اذهب',
  },
  zh: {
    title: '今天你想用AI创造什么？',
    subtitle: '即时寻找用于视频、声音、网站、图像和自动化的最佳人工智能工具。',
    searchPlaceholder: '描述你想做的事（例如：走路的男人视频、克隆声音、创建应用）...',
    quickPromptsTitle: '💡 快捷建议',
    copyPrompt: '复制Prompt',
    copied: '已复制！',
    openTool: '打开官方工具 🚀',
    directoryTitle: '完整AI工具目录',
    directorySubtitle: '探索30多个领先的人工智能生成器和网络平台',
    allCategories: '全部',
    searchToolsPlaceholder: '搜索所有工具...',
    practicalUtility: '实际用途：',
    readyPrompt: '现成Prompt：',
    loginText: '登录 / 注册',
    goButton: 'GO',
  },
  ja: {
    title: '今日はAIで何を作成しますか？',
    subtitle: '動画、音声、Webサイト、画像、自動化のための最高のエージェントとツールを即座に見つけます。',
    searchPlaceholder: 'やりたいことを説明してください（例：歩く男性の動画、声のクローン、アプリ作成）...',
    quickPromptsTitle: '💡 クイック提案',
    copyPrompt: 'プロンプトをコピー',
    copied: 'コピー完了！',
    openTool: '公式ツールを開く 🚀',
    directoryTitle: '完全AIツールディレクトリ',
    directorySubtitle: 'ウェブ上の30以上の主要なAIジェネレーターとプラットフォームを探索',
    allCategories: 'すべて',
    searchToolsPlaceholder: 'すべてのツールを検索...',
    practicalUtility: '実用性：',
    readyPrompt: '準備完了プロンプト：',
    loginText: 'ログイン / 登録',
    goButton: '実行',
  },
  hi: {
    title: 'आज आप AI के साथ क्या बनाना चाहते हैं?',
    subtitle: 'वीडियो, आवाज़, वेबसाइटों, छवियों और स्वचालन के लिए सर्वश्रेष्ठ कृत्रिम बुद्धिमत्ता टूल तुरंत खोजें।',
    searchPlaceholder: 'वर्णन करें कि आप क्या करना चाहते हैं (जैसे: चलने वाले आदमी का वीडियो, आवाज़ क्लोन)...',
    quickPromptsTitle: '💡 त्वरित सुझाव',
    copyPrompt: 'प्रॉम्प्ट कॉपी करें',
    copied: 'कॉपी किया गया!',
    openTool: 'आधिकारिक टूल खोलें 🚀',
    directoryTitle: 'पूर्ण AI टूल निर्देशिका',
    directorySubtitle: '30 से अधिक अग्रणी AI जेनरेटर और वेब प्लेटफ़ॉर्म का अन्वेषण करें',
    allCategories: 'सभी',
    searchToolsPlaceholder: 'सभी टूल खोजें...',
    practicalUtility: 'व्यावहारिक उपयोगिता:',
    readyPrompt: 'तैयार प्रॉम्प्ट:',
    loginText: 'साइन इन / रजिस्टर',
    goButton: 'जाओ',
  },
  ru: {
    title: 'Что вы хотите создать сегодня с помощью ИИ?',
    subtitle: 'Мгновенно найдите лучшие инструменты искусственного интеллекта для видео, голоса, сайтов и изображений.',
    searchPlaceholder: 'Опишите, что вы хотите сделать (например: видео идущего человека, клонировать голос)...',
    quickPromptsTitle: '💡 Быстрые подсказки',
    copyPrompt: 'Копировать Prompt',
    copied: 'Скопировано!',
    openTool: 'Открыть официальный инструмент 🚀',
    directoryTitle: 'полный каталог ИИ-инструментов',
    directorySubtitle: 'Изучите более 30 ведущих генераторов и веб-платформ искусственного интеллекта',
    allCategories: 'Все',
    searchToolsPlaceholder: 'Поиск по всем инструментам...',
    practicalUtility: 'Практическая польза:',
    readyPrompt: 'Готовый Prompt:',
    loginText: 'Войти / Регистрация',
    goButton: 'Идти',
  },
};

export const QUICK_PROMPTS_BY_LANG: Record<SupportedLanguage, string[]> = {
  it: [
    '🎥 Video con un uomo che cammina per TikTok',
    '🎙️ Clonare la mia voce per un podcast',
    '💻 Creare un\'app web con intelligenza artificiale',
    '🎨 Generare immagini con testi perfetti'
  ],
  en: [
    '🎥 Video of a man walking for TikTok',
    '🎙️ Clone my voice for a podcast',
    '💻 Build a web app with artificial intelligence',
    '🎨 Generate images with flawless text'
  ],
  es: [
    '🎥 Video de un hombre caminando para TikTok',
    '🎙️ Clonar mi voz para un podcast',
    '💻 Crear una aplicación web con IA',
    '🎨 Generar imágenes con texto perfecto'
  ],
  fr: [
    '🎥 Vidéo d\'un homme qui marche pour TikTok',
    '🎙️ Cloner ma voix pour un podcast',
    '💻 Créer une application web avec l\'IA',
    '🎨 Générer des images avec du texte parfait'
  ],
  de: [
    '🎥 Video eines gehenden Mannes für TikTok',
    '🎙️ Meine Stimme für einen Podcast klonen',
    '💻 Web-App mit Künstlicher Intelligenz erstellen',
    '🎨 Bilder mit perfektem Text generieren'
  ],
  pt: [
    '🎥 Vídeo de um homem andando para o TikTok',
    '🎙️ Clonar minha voz para um podcast',
    '💻 Criar um aplicativo web com IA',
    '🎨 Gerar imagens com texto perfeito'
  ],
  ar: [
    '🎥 فيديو لرجل يمشي لتيك توك',
    '🎙️ استنساخ صوتي لبودكاست',
    '💻 إنشاء تطبيق ويب بالذكاء الاصطناعي',
    '🎨 توليد صور بنصوص مثالية'
  ],
  zh: [
    '🎥 适合TikTok的走路男人视频',
    '🎙️ 为播客克隆我的声音',
    '💻 用人工智能构建网络应用',
    '🎨 生成完美文字的图像'
  ],
  ja: [
    '🎥 TikTok用の歩く男性の動画',
    '🎙️ ポッドキャスト用に声をクローン',
    '💻 AIでWebアプリを作成する',
    '🎨 完璧なテキストを持つ画像を生成'
  ],
  hi: [
    '🎥 TikTok के लिए चलने वाले आदमी का वीडियो',
    '🎙️ पॉडकास्ट के लिए अपनी आवाज़ क्लोन करें',
    '💻 AI के साथ वेब ऐप बनाएं',
    '🎨 सही टेक्स्ट के साथ छवियां जेनरेट करें'
  ],
  ru: [
    '🎥 Видео идущего человека для TikTok',
    '🎙️ Клонировать мой голос для подкаста',
    '💻 Создать веб-приложение с ИИ',
    '🎨 Создавать изображения с идеальным текстом'
  ],
};
