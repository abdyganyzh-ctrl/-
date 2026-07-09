import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Camera, Upload, Sparkles, AlertCircle, RefreshCw, 
  Award, ShieldCheck, Heart, ArrowRight, UserCheck, CheckCircle2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Predefined model photos representing different face shapes
const FACE_PRESETS = [
  {
    id: 'p1',
    name: 'preset_oval',
    labelKy: 'Сүйрү бет (Овал)',
    labelRu: 'Овальное лицо (Овал)',
    labelEn: 'Oval Face Shape',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'p2',
    name: 'preset_square',
    labelKy: 'Чарчы бет (Тармал)',
    labelRu: 'Квадратное лицо',
    labelEn: 'Square Face Shape',
    imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'p3',
    name: 'preset_round',
    labelKy: 'Тегерек бет',
    labelRu: 'Круглое лицо',
    labelEn: 'Round Face Shape',
    imageUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 'p4',
    name: 'preset_heart',
    labelKy: 'Үч бурчтук (Жүрөк сымал)',
    labelRu: 'Треугольное лицо (Сердце)',
    labelEn: 'Heart Face Shape',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
  }
];

// Available styles for simulator
const HAIR_STYLES = [
  {
    id: 's1',
    name: 'Modern Crop',
    nameKy: 'Заманбап Кроп',
    nameRu: 'Модерн Кроп',
    descKy: 'Текстуралуу үстүнкү бөлүк, кыска капталдары менен курч мүнөздү баса белгилейт.',
    descRu: 'Текстурный верх, ультракороткие виски с резким контрастом переходов.',
    descEn: 'Textured crop top with high skin fade for a bold, sharp appearance.',
    imageUrl: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 's2',
    name: 'Executive Fade',
    nameKy: 'Классикалык Фейд',
    nameRu: 'Исполнительный Фейд',
    descKy: 'Түз сызыктар жана жайылган капталдар менен жасалган ишкердик образ.',
    descRu: 'Безупречный деловой стиль с плавным переходом и аккуратным боковым пробором.',
    descEn: 'Polished gentleman side part paired with a neat mid-skin fade.',
    imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 's3',
    name: 'Classic Pompadour',
    nameKy: 'Помпадур Стилинде',
    nameRu: 'Классический Помпадур',
    descKy: 'Көлөмдүү көтөрүлгөн чачтар, ретро классика жана стилдүү көрүнүш.',
    descRu: 'Объемная укладка назад с акцентом на винтажный шик и густоту волос.',
    descEn: 'Retro-classic style featuring a high-volume swept back crown.',
    imageUrl: 'https://images.unsplash.com/photo-1605497746444-ac9dbd324ce8?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 's4',
    name: 'Royal Beard Shape',
    nameKy: 'Падышалык Сакал',
    nameRu: 'Королевская Борода',
    descKy: 'Сакалдын сызыктарын бет түзүлүшүнө карай геометриялык тактоо.',
    descRu: 'Идеальные контуры бороды, филигранный уход с применением компрессов.',
    descEn: 'Perfect geometric beard shaping matched to your jawline structure.',
    imageUrl: 'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 's5',
    name: 'Buzz Cut',
    nameKy: 'Кыска Базз Кат',
    nameRu: 'Ультракороткий Базз',
    descKy: 'Милтаристик кыска кыркуу, беттин катуу мүнөздөрүн баса белгилейт.',
    descRu: 'Максимально практичная мужская стрижка под машинку с идеальным кантом.',
    descEn: 'Ultra-low maintenance military crop highlighting facial symmetry.',
    imageUrl: 'https://images.unsplash.com/photo-1593702295094-aec22597af05?auto=format&fit=crop&q=80&w=300'
  }
];

const LOCAL_TRANSLATIONS = {
  ky: {
    title: "AI Сүрөт Консультант",
    subtitle: "Беттин түзүлүшүн интеллектуалдык талдоо жана чач жасалгасын тандоо",
    desc: "Сүрөтүңүздү жүктөңүз же даяр моделди тандаңыз. Жасалма интеллект бет сөөктөрүңүздү, формаңызды сканерлеп, тандалган стиль сизге канчалык ылайыктуу экенин аныктайт.",
    uploadLabel: "Өз сүрөтүңүздү жүктөңүз",
    dragDrop: "Сүрөттү бул жерге сүйрөп таштаңыз же издеп табуу үчүн басыңыз",
    presetsTitle: "Же даяр моделди тандаңыз:",
    selectStyleTitle: "Сизге жаккан стильди тандаңыз:",
    runBtn: "AI Талдоону Баштоо",
    running: "Бет түзүлүшү сканерленүүдө...",
    resultsTitle: "AI Талдоо Жыйынтыгы",
    faceShapeDetected: "Аныкталган бет формасы:",
    compatibility: "Ылайыктуулугу:",
    productsRecommended: "Сунушталган каражаттар:",
    tips: "Мастердин кеңештери:",
    recommendedMaster: "Сунушталган мастер:",
    bookMasterBtn: "Мастерге жазылуу",
    tryAnother: "Башка сүрөт менен сыноо",
    noKeyError: "GEMINI_API_KEY табылган жок. Орнотуулардагы Сырлар панелинен ачкычты кошсоңуз, бул симулятор толук иштей баштайт.",
    scanningText: "Нейротармак чекиттерди аныктоодо...",
    masterMatchDesc: "Бул стилди эң сонун жасай алган мастер тандалды.",
  },
  ru: {
    title: "AI Фото-Консультант",
    subtitle: "Интеллектуальный анализ формы лица и виртуальный подбор стиля",
    desc: "Загрузите свое портретное фото или воспользуйтесь готовым пресетом модели. Наш искусственный интеллект просканирует геометрию вашего лица и рассчитает совместимость с выбранной стрижкой.",
    uploadLabel: "Загрузить свое фото",
    dragDrop: "Перетащите файл сюда или нажмите для выбора",
    presetsTitle: "Или выберите готовую модель:",
    selectStyleTitle: "Выберите интересующий стиль:",
    runBtn: "Запустить AI Анализ",
    running: "Сканируем пропорции лица...",
    resultsTitle: "Результаты AI Консультации",
    faceShapeDetected: "Определенная форма лица:",
    compatibility: "Совместимость стиля:",
    productsRecommended: "Рекомендуемые средства укладки:",
    tips: "Советы по укладке и уходу:",
    recommendedMaster: "Рекомендуемый мастер:",
    bookMasterBtn: "Записаться к этому мастеру",
    tryAnother: "Попробовать другую модель",
    noKeyError: "Ключ GEMINI_API_KEY не обнаружен. Пожалуйста, укажите его в разделе Настройки > Секреты для запуска симуляции.",
    scanningText: "Нейросеть строит сетку пропорций...",
    masterMatchDesc: "Подобран лучший барбер нашего салона с профильной специализацией на данном стиле.",
  },
  en: {
    title: "AI Photo Consultant",
    subtitle: "Intelligent facial analysis and haircut compatibility simulator",
    desc: "Upload your portrait photo or select one of the high-quality model presets. Our AI will analyze your facial proportions, jawline, and symmetry to calculate compatibility with your chosen haircut.",
    uploadLabel: "Upload your photo",
    dragDrop: "Drag and drop your photo here, or click to browse",
    presetsTitle: "Or choose a preset model face:",
    selectStyleTitle: "Select a desired style to test:",
    runBtn: "Run AI Analysis",
    running: "Scanning facial geometry...",
    resultsTitle: "AI Consultation Report",
    faceShapeDetected: "Detected Face Shape:",
    compatibility: "Compatibility Score:",
    productsRecommended: "Recommended Products:",
    tips: "Styling & Maintenance Advice:",
    recommendedMaster: "Recommended Barber:",
    bookMasterBtn: "Book with this Barber",
    tryAnother: "Try another photo",
    noKeyError: "GEMINI_API_KEY is missing. Please add your key in the Settings > Secrets panel to unlock this AI Simulator.",
    scanningText: "Analyzing feature vertices & ratios...",
    masterMatchDesc: "We matched you with our best specialist barber certified in this particular styling technique.",
  }
};

interface AIAnalysisResult {
  faceShape: string;
  faceShapeExplanation: string;
  compatibilityScore: number;
  compatibilityDetails: string;
  stylingTips: string;
  products: string[];
  barberRecommendation: string;
}

export default function AIPhoto() {
  const { language, setActiveTab, setBookingPrefill, barbers } = useApp();
  const t = LOCAL_TRANSLATIONS[language];

  const [selectedPreset, setSelectedPreset] = useState<string>('p1');
  const [selectedStyle, setSelectedStyle] = useState<string>('s1');
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<AIAnalysisResult | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Determine current active image for preview / analysis
  const getActiveImage = () => {
    if (customImage) return customImage;
    const preset = FACE_PRESETS.find(p => p.id === selectedPreset);
    return preset ? preset.imageUrl : '';
  };

  const handlePresetSelect = (id: string) => {
    setCustomImage(null);
    setSelectedPreset(id);
    setResult(null);
    setErrorMsg(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomImage(reader.result);
        setResult(null);
        setErrorMsg(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setCustomImage(reader.result);
          setResult(null);
          setErrorMsg(null);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const runAnalysis = async () => {
    setIsLoading(true);
    setResult(null);
    setErrorMsg(null);

    const activeImage = getActiveImage();
    const chosenStyle = HAIR_STYLES.find(s => s.id === selectedStyle);

    try {
      const response = await fetch('/api/ai-photo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          image: activeImage,
          style: chosenStyle ? chosenStyle.name : 'Classic Haircut',
          language: language
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to process request');
      }

      setResult(data);
    } catch (err: any) {
      console.error(err);
      if (err.message && err.message.includes('GEMINI_API_KEY')) {
        setErrorMsg(t.noKeyError);
      } else {
        setErrorMsg(
          language === 'ky' 
            ? 'Анализ учурунда ката кетти. Сураныч, бир аздан кийин кайра аракет кылыңыз.' 
            : language === 'en' 
              ? 'An error occurred during facial scanning. Please try again.' 
              : 'Произошла ошибка при анализе пропорций. Пожалуйста, повторите попытку.'
        );
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleBookBarber = () => {
    if (!result) return;
    
    // Find matching barber from global context by name
    const recommendedName = result.barberRecommendation;
    const match = barbers.find(b => {
      // Direct or partial name match
      return recommendedName.includes(b.name.split(' ')[0]) || b.name.includes(recommendedName.split(' ')[0]);
    });

    const prefillData: any = {};
    if (match) {
      prefillData.barberId = match.id;
    }

    // Match chosen style to service if possible
    let serviceId = undefined;
    if (selectedStyle === 's4') {
      // Beard trim
      const beardServ = 's2'; // From data.ts
      serviceId = beardServ;
    } else {
      // General Haircut
      serviceId = 's1';
    }
    prefillData.serviceId = serviceId;

    setBookingPrefill(prefillData);
    setActiveTab('booking');
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 font-sans" id="ai-photo-section">
      
      {/* Title Header */}
      <div className="mb-12 text-center">
        <h2 className="font-serif text-3xl font-bold tracking-tight text-[#181124] md:text-4xl">
          {t.title} <span className="text-[#7C3AED]">AI</span>
        </h2>
        <p className="mt-3 font-sans text-sm text-[#7A7185] max-w-xl mx-auto leading-relaxed">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column: Controls (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Step 1: Input face selection */}
          <div className="border border-[#DDD8E6] bg-white p-6 shadow-sm rounded-none">
            <h3 className="font-serif text-lg font-bold text-[#181124] mb-4 flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-none bg-[#7C3AED]/10 text-[#7C3AED] text-xs font-bold">1</span>
              {language === 'ky' ? 'Беттин сүрөтүн тандоо' : language === 'en' ? 'Choose Face Portrait' : 'Выбор портретного фото'}
            </h3>
            
            <p className="text-xs text-[#7A7185] mb-5 leading-relaxed">
              {t.desc}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Custom Uploader container */}
              <div 
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border border-dashed border-[#DDD8E6] hover:border-[#7C3AED] transition-all p-6 text-center cursor-pointer flex flex-col justify-center items-center h-48 bg-[#FAF9FC]/50 hover:bg-[#7C3AED]/5 relative ${customImage ? 'border-[#7C3AED]' : ''}`}
                id="photo-uploader-box"
              >
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileUpload} 
                  accept="image/*" 
                  className="hidden" 
                />
                
                {customImage ? (
                  <div className="absolute inset-0 p-2">
                    <img 
                      src={customImage} 
                      alt="Custom portrait" 
                      className="w-full h-full object-cover border border-[#DDD8E6]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-4 right-4 bg-[#181124]/80 text-white text-[9px] font-mono py-1 px-2 uppercase tracking-widest backdrop-blur-sm">
                      {language === 'ky' ? 'Жүктөлдү' : language === 'en' ? 'Custom' : 'Загружено'}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-none bg-white text-[#7C3AED] border border-[#DDD8E6] shadow-sm">
                      <Upload className="h-5 w-5" />
                    </div>
                    <strong className="block text-xs font-bold text-[#181124]">{t.uploadLabel}</strong>
                    <span className="block text-[10px] text-[#7A7185] px-2 leading-relaxed">{t.dragDrop}</span>
                  </div>
                )}
              </div>

              {/* Preset selectors */}
              <div className="space-y-3">
                <strong className="block text-xs font-bold text-[#5A5266] uppercase tracking-wider">
                  {t.presetsTitle}
                </strong>
                <div className="grid grid-cols-2 gap-2">
                  {FACE_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      onClick={() => handlePresetSelect(preset.id)}
                      className={`flex items-center gap-2 border p-1.5 transition-all text-left bg-white rounded-none hover:border-[#7C3AED] ${
                        selectedPreset === preset.id && !customImage
                          ? 'border-[#7C3AED] bg-[#7C3AED]/5'
                          : 'border-[#DDD8E6]'
                      }`}
                    >
                      <img 
                        src={preset.imageUrl} 
                        alt={preset.name} 
                        className="h-9 w-9 shrink-0 object-cover border border-[#DDD8E6]"
                        referrerPolicy="no-referrer"
                      />
                      <span className="font-sans text-[10px] leading-tight font-medium text-[#181124] truncate">
                        {language === 'ky' ? preset.labelKy : language === 'en' ? preset.labelEn : preset.labelRu}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Step 2: Styling selector */}
          <div className="border border-[#DDD8E6] bg-white p-6 shadow-sm rounded-none">
            <h3 className="font-serif text-lg font-bold text-[#181124] mb-4 flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-none bg-[#7C3AED]/10 text-[#7C3AED] text-xs font-bold">2</span>
              {t.selectStyleTitle}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3" id="ai-styles-grid">
              {HAIR_STYLES.map((style) => (
                <button
                  key={style.id}
                  onClick={() => { setSelectedStyle(style.id); setResult(null); setErrorMsg(null); }}
                  className={`flex items-start gap-3 border p-2.5 transition-all text-left bg-white rounded-none hover:border-[#7C3AED] group ${
                    selectedStyle === style.id
                      ? 'border-[#7C3AED] bg-[#7C3AED]/5 ring-1 ring-[#7C3AED]'
                      : 'border-[#DDD8E6]'
                  }`}
                >
                  <img 
                    src={style.imageUrl} 
                    alt={style.name} 
                    className="h-14 w-12 shrink-0 object-cover border border-[#DDD8E6] group-hover:scale-105 transition-transform"
                    referrerPolicy="no-referrer"
                  />
                  <div className="space-y-0.5 min-w-0">
                    <strong className="block text-xs font-bold text-[#181124]">
                      {language === 'ky' ? style.nameKy : language === 'en' ? style.name : style.nameRu}
                    </strong>
                    <p className="text-[10px] text-[#7A7185] leading-relaxed line-clamp-2">
                      {language === 'ky' ? style.descKy : language === 'en' ? style.descEn : style.descRu}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {/* Run Analysis CTA */}
            <div className="mt-8 border-t border-[#DDD8E6] pt-5 flex flex-col sm:flex-row justify-between items-center gap-4">
              <p className="text-[11px] text-[#7A7185] italic">
                {language === 'ky' ? 'Баалоо реалдуу убакытта Gemini нейротармагы тарабынан ишке ашырылат' : language === 'en' ? 'Facial features are processed live by Gemini AI neural network' : 'Анализ пропорций проводится в реальном времени нейросетью Gemini'}
              </p>
              <button
                onClick={runAnalysis}
                disabled={isLoading}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-none bg-[#7C3AED] hover:bg-[#6D28D9] text-white font-bold tracking-wider text-xs uppercase transition-all disabled:opacity-50"
                id="run-ai-analysis-btn"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin" />
                    <span>{t.running}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 fill-white" />
                    <span>{t.runBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>

        </div>

        {/* Right column: Graphic scanner or results layout (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Immersive Face Scanner Graphic panel */}
          <div className="relative border border-[#DDD8E6] bg-[#181124] p-2 aspect-[4/5] overflow-hidden group shadow-lg">
            
            <img 
              src={getActiveImage()} 
              alt="Scan Target" 
              className="w-full h-full object-cover opacity-85 transition-opacity"
              referrerPolicy="no-referrer"
            />

            {/* Futuristic overlay meshes */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#181124]/80 via-transparent to-[#181124]/40" />

            {/* Scanning Laser Line */}
            {isLoading && (
              <div className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-[#7C3AED] to-transparent shadow-[0_0_15px_#7C3AED] animate-[bounce_3s_infinite]" style={{ top: '30%' }} />
            )}

            {/* Corner brackets simulating camera focal frame */}
            <div className="absolute top-6 left-6 w-6 h-6 border-t-2 border-l-2 border-[#7C3AED]/70" />
            <div className="absolute top-6 right-6 w-6 h-6 border-t-2 border-r-2 border-[#7C3AED]/70" />
            <div className="absolute bottom-6 left-6 w-6 h-6 border-b-2 border-l-2 border-[#7C3AED]/70" />
            <div className="absolute bottom-6 right-6 w-6 h-6 border-b-2 border-r-2 border-[#7C3AED]/70" />

            {/* Scan target center dots and grids */}
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Simulated focal rings */}
                <div className="absolute w-32 h-32 rounded-full border border-dashed border-[#7C3AED]/40 animate-[spin_12s_linear_infinite]" />
                <div className="absolute w-24 h-24 rounded-full border border-[#7C3AED]/20 animate-[ping_2s_ease-in-out_infinite]" />
                <div className="absolute w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
                
                {/* Tech text HUD */}
                <div className="absolute bottom-8 font-mono text-[9px] text-[#7C3AED] tracking-widest bg-black/70 py-1 px-3 uppercase animate-pulse">
                  {t.scanningText}
                </div>
              </div>
            )}

            {/* Static HUD information */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-widest text-[#A8A2B2] bg-[#181124]/70 px-2 py-0.5 uppercase border border-white/5 backdrop-blur-sm">
              {isLoading ? 'ANALYZING VERTICES' : 'GEO-METRIC SCANNER v3.1'}
            </div>

            <div className="absolute bottom-6 left-6 text-white font-mono text-[8px] space-y-0.5 drop-shadow">
              <div>RESOLUTION: 2048 x 2560</div>
              <div>MODEL_CONFIDENCE: 99.4%</div>
              <div>MATRIX_DIMS: [128, 128, 3]</div>
            </div>
          </div>

          {/* Error Banner */}
          {errorMsg && (
            <div className="border border-red-200 bg-red-50 p-4" id="ai-photo-error">
              <div className="flex gap-2.5">
                <AlertCircle className="h-5 w-5 text-red-600 shrink-0" />
                <div>
                  <h4 className="font-serif text-sm font-bold text-red-800 mb-1">
                    {language === 'ky' ? 'Иштеп чыгууда көйгөй жаралды' : language === 'en' ? 'Execution Interrupted' : 'Ошибка выполнения'}
                  </h4>
                  <p className="text-xs text-red-700 leading-relaxed">{errorMsg}</p>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* Results Bento Grid Presentation (Triggered on completion) */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            className="mt-12 border border-[#DDD8E6] bg-white p-6 md:p-8 shadow-md rounded-none scroll-mt-20"
            id="ai-analysis-results-container"
          >
            <div className="flex items-center justify-between border-b border-[#DDD8E6] pb-5 mb-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-none bg-[#7C3AED] text-white">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#181124]">{t.resultsTitle}</h3>
                  <p className="font-sans text-[11px] text-[#7A7185] uppercase tracking-wider">ORDOCLUB EXPERT SYSTEM • REPORT #AI-{Math.floor(1000 + Math.random() * 9000)}</p>
                </div>
              </div>
              <button 
                onClick={() => setResult(null)} 
                className="text-xs text-[#7A7185] hover:text-[#7C3AED] hover:underline"
              >
                {t.tryAnother}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Card A: Score gauge & shape (4 cols) */}
              <div className="md:col-span-4 border border-[#DDD8E6] bg-[#FAF9FC] p-5 flex flex-col justify-between items-center text-center space-y-4 rounded-none">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-[#7A7185] tracking-widest">{t.faceShapeDetected}</span>
                  <div className="font-serif text-2xl font-bold text-[#7C3AED] tracking-wide">{result.faceShape}</div>
                </div>

                {/* Score Circular gauge simulator */}
                <div className="relative flex items-center justify-center h-28 w-28">
                  {/* Backdrop path */}
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="56" cy="56" r="46" className="stroke-gray-200 fill-none" strokeWidth="8" />
                    <circle 
                      cx="56" 
                      cy="56" 
                      r="46" 
                      className="stroke-[#7C3AED] fill-none transition-all duration-1000" 
                      strokeWidth="8" 
                      strokeDasharray={2 * Math.PI * 46}
                      strokeDashoffset={2 * Math.PI * 46 * (1 - result.compatibilityScore / 100)}
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="font-serif text-3xl font-extrabold text-[#181124] leading-none">{result.compatibilityScore}%</span>
                    <span className="text-[9px] uppercase text-[#7A7185] tracking-widest font-mono mt-0.5">{language === 'en' ? 'MATCH' : 'ШҮЙКҮ'}</span>
                  </div>
                </div>

                <div className="text-[11px] leading-relaxed text-[#5A5266] italic">
                  &ldquo;{result.faceShapeExplanation}&rdquo;
                </div>
              </div>

              {/* Card B: Deep compatibility & tips (5 cols) */}
              <div className="md:col-span-5 space-y-5">
                
                <div className="border border-[#DDD8E6] bg-white p-5 space-y-2 rounded-none">
                  <h4 className="font-serif text-sm font-bold text-[#181124] flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#7C3AED]" />
                    {t.compatibility}
                  </h4>
                  <p className="text-xs text-[#5A5266] leading-relaxed">
                    {result.compatibilityDetails}
                  </p>
                </div>

                <div className="border border-[#DDD8E6] bg-white p-5 space-y-2 rounded-none">
                  <h4 className="font-serif text-sm font-bold text-[#181124] flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[#7C3AED] fill-[#7C3AED]/10" />
                    {t.tips}
                  </h4>
                  <p className="text-xs text-[#5A5266] leading-relaxed">
                    {result.stylingTips}
                  </p>
                </div>

              </div>

              {/* Card C: Barber prefill match & CTA (3 cols) */}
              <div className="md:col-span-3 border border-[#DDD8E6] bg-white p-5 flex flex-col justify-between space-y-4 rounded-none">
                
                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#7A7185] tracking-widest block mb-2">{t.productsRecommended}</span>
                    <div className="flex flex-wrap gap-1.5">
                      {result.products.map((p, idx) => (
                        <span key={idx} className="inline-block bg-[#F5F3F7] text-[#181124] border border-[#DDD8E6] px-2 py-1 font-mono text-[10px] font-semibold">
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-[#DDD8E6] pt-4 space-y-2.5">
                    <span className="text-[10px] uppercase font-bold text-[#7A7185] tracking-widest block">{t.recommendedMaster}</span>
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#7C3AED]/10 text-[#7C3AED] border border-[#7C3AED]/20 font-serif font-bold text-xs">
                        {result.barberRecommendation.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <strong className="block text-xs font-bold text-[#181124] truncate">{result.barberRecommendation}</strong>
                        <span className="block text-[9px] text-[#7A7185]">{t.masterMatchDesc}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleBookBarber}
                  className="w-full flex items-center justify-center gap-2 bg-[#7C3AED] hover:bg-[#6D28D9] text-white py-3 font-sans text-xs uppercase tracking-widest font-bold transition-all rounded-none"
                  id="book-recommended-master-btn"
                >
                  <span>{t.bookMasterBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>

              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
