import { Barber, Service, PortfolioItem, Appointment } from './types';

export const BARBERS: Barber[] = [
  {
    id: 'b1',
    name: 'Александр Ковалев',
    specialty: 'Топ-Барбер',
    rating: 4.9,
    reviewsCount: 142,
    avatar: 'https://images.unsplash.com/photo-1618077360395-f3068be8e001?auto=format&fit=crop&q=80&w=400',
    bio: 'Специализируется на создании классических стрижек, современных текстурных кропов и безупречном моделировании бороды. Знает, как подчеркнуть форму лица правильными пропорциями.',
    experienceYears: 7,
    skills: ['Классический кроп', 'Fade (Фейд)', 'Моделирование бороды', 'Королевское бритье', 'Камуфляж']
  },
  {
    id: 'b2',
    name: 'Дмитрий Соколов',
    specialty: 'Шеф-Барбер',
    rating: 5.0,
    reviewsCount: 218,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
    bio: 'Легенда нашего барбершопа. Эксперт по опасной бритве и премиальному SPA-уходу за лицом. Обладает ювелирной точностью, считает стрижку настоящим искусством геометрии.',
    experienceYears: 10,
    skills: ['Премиальный SPA-уход', 'Опасное бритье', 'Классический Side Part', 'Камуфляж седины', 'Андеркат']
  },
  {
    id: 'b3',
    name: 'Артем Морозов',
    specialty: 'Барбер-Стилист',
    rating: 4.8,
    reviewsCount: 96,
    avatar: 'https://images.unsplash.com/photo-1620122303020-43ec4b6cf7f8?auto=format&fit=crop&q=80&w=400',
    bio: 'Мастер современных креативных стилей, удлиненных стрижек и сложных узоров на висках (Hair Tattoo). Постоянно следит за мировыми трендами уличной моды.',
    experienceYears: 4,
    skills: ['Креативные стрижки', 'Hair Tattoo (узоры)', 'Удлиненные стрижки', 'Mullet (Маллет)', 'Окрашивание']
  }
];

export const SERVICES: Service[] = [
  {
    id: 's1',
    name: 'Мужская стрижка',
    category: 'haircut',
    price: 1500,
    duration: 45,
    description: 'Мытье головы с массажем, индивидуальный подбор формы, стрижка ножницами и машинкой, укладка премиальной помадой или глиной.'
  },
  {
    id: 's2',
    name: 'Стрижка бороды и усов',
    category: 'beard',
    price: 1000,
    duration: 30,
    description: 'Создание четкого контура триммером и бритвой-шаветт, проработка формы бороды ножницами, распаривание с эфирными маслами и питание.'
  },
  {
    id: 's3',
    name: 'Комбо: Стрижка + Борода',
    category: 'combo',
    price: 2200,
    duration: 75,
    description: 'Самая популярная услуга. Полный цикл ухода: фирменная стрижка волос и детальное оформление бороды. Выгодно и стильно.'
  },
  {
    id: 's4',
    name: 'Детская стрижка (до 12 лет)',
    category: 'haircut',
    price: 1200,
    duration: 40,
    description: 'Аккуратная стрижка для юных джентльменов. Дружелюбный подход мастера, мультфильмы, вкусный сок и сладкий комплимент.'
  },
  {
    id: 's5',
    name: 'Камуфляж седины (волосы или борода)',
    category: 'spa',
    price: 1100,
    duration: 30,
    description: 'Мягкое тонирование седины специальным безаммиачным красителем. Естественный оттенок без эффекта окрашенных волос.'
  },
  {
    id: 's6',
    name: 'Черная маска & Спа-уход',
    category: 'spa',
    price: 900,
    duration: 25,
    description: 'Глубокое очищение кожи лица угольной маской-пленкой, распаривание полотенцем, нанесение увлажняющего крема и патчей под глаза.'
  },
  {
    id: 's7',
    name: 'Королевское бритьё',
    category: 'spa',
    price: 1800,
    duration: 50,
    description: 'Премиальный ритуал бритья горячим компрессом, массажем лица, использованием взбитой помазком пены и острой опасной бритвы.'
  }
];

export const INITIAL_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Высокий Текстурный Фейд (High Fade)',
    description: 'Чистейший переход от нуля и акцентированная текстура сверху с матовым финишем.',
    imageUrl: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&q=80&w=600',
    category: 'haircut',
    barberId: 'b1',
    barberName: 'Александр Ковалев',
    likes: 42,
    likedByUserIds: []
  },
  {
    id: 'p2',
    title: 'Оформление Бороды с четкими линиями',
    description: 'Распаривание, бритье шаветтой по контурам и уход увлажняющим маслом премиум-класса.',
    imageUrl: 'https://images.unsplash.com/photo-1599351431247-f509408793cd?auto=format&fit=crop&q=80&w=600',
    category: 'beard',
    barberId: 'b2',
    barberName: 'Дмитрий Соколов',
    likes: 58,
    likedByUserIds: []
  },
  {
    id: 'p3',
    title: 'Современный Андеркат (Undercut)',
    description: 'Смелый контраст между короткими висками и объемным верхом, уложенным назад.',
    imageUrl: 'https://images.unsplash.com/photo-1517832606589-7a598bbd5951?auto=format&fit=crop&q=80&w=600',
    category: 'haircut',
    barberId: 'b3',
    barberName: 'Артем Морозов',
    likes: 31,
    likedByUserIds: []
  },
  {
    id: 'p4',
    title: 'Классический Кроп (French Crop)',
    description: 'Идеальная ровная челка, плотная текстура и средний фейд по бокам. Практично и мужественно.',
    imageUrl: 'https://images.unsplash.com/photo-1605497746444-051f4b009e5c?auto=format&fit=crop&q=80&w=600',
    category: 'haircut',
    barberId: 'b1',
    barberName: 'Александр Ковалев',
    likes: 49,
    likedByUserIds: []
  },
  {
    id: 'p5',
    title: 'Королевский бритвенный уход и борода',
    description: 'Комплексный спа-ритуал бритья опасным лезвием и укладки длинной бороды.',
    imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=600',
    category: 'combo',
    barberId: 'b2',
    barberName: 'Дмитрий Соколов',
    likes: 64,
    likedByUserIds: []
  },
  {
    id: 'p6',
    title: 'Креативный Кроп с выбритым узором',
    description: 'Текстурная стрижка с оригинальной геометрической линией (Hair Tattoo) на затылке.',
    imageUrl: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600',
    category: 'haircut',
    barberId: 'b3',
    barberName: 'Артем Морозов',
    likes: 39,
    likedByUserIds: []
  }
];

export const TIME_SLOTS = [
  '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'app_prev_1',
    clientId: 'user_default',
    clientName: 'Алексей Иванов',
    clientPhone: '+7 (999) 123-45-67',
    barberId: 'b1',
    barberName: 'Александр Ковалев',
    serviceId: 's1',
    serviceName: 'Мужская стрижка',
    date: '2026-06-20',
    timeSlot: '11:00',
    price: 1500,
    status: 'completed',
    bonusEarned: 150,
    review: {
      rating: 5,
      text: 'Великолепная работа! Александр сразу понял, какая форма мне нужна, и сделал все идеально.',
      date: '2026-06-20'
    }
  },
  {
    id: 'app_prev_2',
    clientId: 'user_default',
    clientName: 'Алексей Иванов',
    clientPhone: '+7 (999) 123-45-67',
    barberId: 'b2',
    barberName: 'Дмитрий Соколов',
    serviceId: 's3',
    serviceName: 'Комбо: Стрижка + Борода',
    date: '2026-05-15',
    timeSlot: '14:00',
    price: 2200,
    status: 'completed',
    bonusEarned: 220,
    review: {
      rating: 5,
      text: 'Дмитрий — настоящий мастер своего дела! Опасная бритва — это нечто, всем рекомендую этот спа-процесс.',
      date: '2026-05-15'
    }
  }
];
