import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Barber, Service, Appointment, PortfolioItem } from '../types';
import { BARBERS, SERVICES, INITIAL_PORTFOLIO, INITIAL_APPOINTMENTS } from '../data';

interface AppContextType {
  language: 'ky' | 'ru' | 'en';
  setLanguage: (lang: 'ky' | 'ru' | 'en') => void;
  currentUser: User | null;
  users: User[];
  appointments: Appointment[];
  portfolio: PortfolioItem[];
  services: Service[];
  barbers: Barber[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  bookingPrefill: { serviceId?: string; barberId?: string } | null;
  setBookingPrefill: (prefill: { serviceId?: string; barberId?: string } | null) => void;
  login: (phone: string, role?: 'client' | 'barber' | 'admin') => { success: boolean; message: string };
  register: (name: string, phone: string, email: string) => { success: boolean; message: string };
  logout: () => void;
  createAppointment: (appointmentData: {
    barberId: string;
    barberName: string;
    serviceId: string;
    serviceName: string;
    date: string;
    timeSlot: string;
    price: number;
    bonusUsed: number;
  }) => { success: boolean; appointment: Appointment };
  cancelAppointment: (id: string) => void;
  updateAppointmentStatus: (id: string, status: Appointment['status']) => void;
  submitReview: (appointmentId: string, rating: number, text: string) => void;
  toggleLikePortfolio: (id: string) => void;
  updateUserBonus: (userId: string, points: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const DEFAULT_CLIENT: User = {
  id: 'user_default',
  name: 'Алексей Иванов',
  email: 'alex.ivanov@mail.ru',
  phone: '+7 (999) 123-45-67',
  role: 'client',
  bonusPoints: 350,
  createdAt: '2026-04-10'
};

const MOCK_BARBER_USER: User = {
  id: 'barber_user',
  name: 'Александр Ковалев',
  email: 'alex.barber@barbershop.ru',
  phone: '+7 (999) 777-77-77',
  role: 'barber',
  bonusPoints: 0,
  createdAt: '2026-01-01'
};

const MOCK_ADMIN_USER: User = {
  id: 'admin_user',
  name: 'Главный Администратор',
  email: 'admin@barbershop.ru',
  phone: '+7 (999) 000-00-00',
  role: 'admin',
  bonusPoints: 0,
  createdAt: '2026-01-01'
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('barber_users');
    if (saved) return JSON.parse(saved);
    return [DEFAULT_CLIENT, MOCK_BARBER_USER, MOCK_ADMIN_USER];
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('barber_current_user');
    if (saved) return JSON.parse(saved);
    // Default logged in client for instant demonstration without hassle
    return DEFAULT_CLIENT;
  });

  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('barber_appointments');
    if (saved) return JSON.parse(saved);
    return INITIAL_APPOINTMENTS;
  });

  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(() => {
    const saved = localStorage.getItem('barber_portfolio');
    if (saved) return JSON.parse(saved);
    return INITIAL_PORTFOLIO;
  });

  const [activeTab, setActiveTab] = useState<string>('home');
  const [language, setLanguageState] = useState<'ky' | 'ru' | 'en'>(() => {
    const saved = localStorage.getItem('barber_language');
    return (saved as 'ky' | 'ru' | 'en') || 'ky';
  });

  const setLanguage = (lang: 'ky' | 'ru' | 'en') => {
    setLanguageState(lang);
    localStorage.setItem('barber_language', lang);
  };

  const [bookingPrefill, setBookingPrefill] = useState<{ serviceId?: string; barberId?: string } | null>(null);

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem('barber_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('barber_current_user', JSON.stringify(currentUser));
      // Sync currentUser changes back to the users list
      setUsers(prev => prev.map(u => u.id === currentUser.id ? currentUser : u));
    } else {
      localStorage.removeItem('barber_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('barber_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('barber_portfolio', JSON.stringify(portfolio));
  }, [portfolio]);

  const login = (phone: string, preferredRole?: 'client' | 'barber' | 'admin') => {
    const cleanPhone = phone.replace(/\D/g, '');
    let found = users.find(u => u.phone.replace(/\D/g, '') === cleanPhone);

    if (found) {
      // If we requested a specific mock role and are signing into an admin/barber account
      if (preferredRole && found.role !== preferredRole) {
        // Find existing or switch for testing purposes
        const roleSpecific = users.find(u => u.role === preferredRole);
        if (roleSpecific) {
          found = roleSpecific;
        }
      }
      setCurrentUser(found);
      return { success: true, message: `С возвращением, ${found.name}!` };
    }

    // Auto-create user if not found (makes the demo super seamless!)
    const newUser: User = {
      id: `user_${Date.now()}`,
      name: 'Гость Барбершопа',
      email: '',
      phone: phone,
      role: 'client',
      bonusPoints: 100, // 100 welcome points!
      createdAt: new Date().toISOString().split('T')[0]
    };
    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return { success: true, message: 'Регистрация успешна! Вам начислено 100 приветственных бонусов.' };
  };

  const register = (name: string, phone: string, email: string) => {
    const cleanPhone = phone.replace(/\D/g, '');
    const exists = users.some(u => u.phone.replace(/\D/g, '') === cleanPhone);

    if (exists) {
      return { success: false, message: 'Пользователь с таким номером телефона уже зарегистрирован.' };
    }

    const newUser: User = {
      id: `user_${Date.now()}`,
      name,
      email,
      phone,
      role: 'client',
      bonusPoints: 200, // 200 welcome points on full signup!
      createdAt: new Date().toISOString().split('T')[0]
    };

    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return { success: true, message: 'Успешная регистрация! Дарим 200 бонусов на первый визит.' };
  };

  const logout = () => {
    setCurrentUser(null);
    setActiveTab('home');
  };

  const createAppointment = (appointmentData: {
    barberId: string;
    barberName: string;
    serviceId: string;
    serviceName: string;
    date: string;
    timeSlot: string;
    price: number;
    bonusUsed: number;
  }) => {
    if (!currentUser) {
      return { success: false, appointment: {} as Appointment };
    }

    // 10% of appointment value is earned as bonus points
    const bonusEarned = Math.round((appointmentData.price - appointmentData.bonusUsed) * 0.1);

    const newAppointment: Appointment = {
      id: `app_${Date.now()}`,
      clientId: currentUser.id,
      clientName: currentUser.name,
      clientPhone: currentUser.phone,
      ...appointmentData,
      status: 'confirmed', // bookings are confirmed automatically in this simulation
      bonusUsed: appointmentData.bonusUsed,
      bonusEarned: bonusEarned
    };

    setAppointments(prev => [newAppointment, ...prev]);

    // Update user's bonus points: deduct used, add earned (will be credited when completed, but let's deduct immediately for reservation)
    setCurrentUser(prev => {
      if (!prev) return null;
      return {
        ...prev,
        bonusPoints: Math.max(0, prev.bonusPoints - appointmentData.bonusUsed)
      };
    });

    return { success: true, appointment: newAppointment };
  };

  const cancelAppointment = (id: string) => {
    setAppointments(prev => prev.map(app => {
      if (app.id === id) {
        // Return used bonus points if they were applied
        if (app.clientId === currentUser?.id && app.bonusUsed) {
          setCurrentUser(user => {
            if (!user) return null;
            return {
              ...user,
              bonusPoints: user.bonusPoints + (app.bonusUsed || 0)
            };
          });
        }
        return { ...app, status: 'cancelled' };
      }
      return app;
    }));
  };

  const updateAppointmentStatus = (id: string, status: Appointment['status']) => {
    setAppointments(prev => prev.map(app => {
      if (app.id === id) {
        // If transitioning to completed, credit the earned bonus points to the client
        if (status === 'completed' && app.status !== 'completed' && app.bonusEarned) {
          setUsers(allUsers => allUsers.map(u => {
            if (u.id === app.clientId) {
              const updatedPoints = u.bonusPoints + (app.bonusEarned || 0);
              // Also sync current user if it is the client
              if (currentUser && currentUser.id === u.id) {
                setTimeout(() => {
                  setCurrentUser(curr => curr ? { ...curr, bonusPoints: updatedPoints } : null);
                }, 0);
              }
              return { ...u, bonusPoints: updatedPoints };
            }
            return u;
          }));
        }
        return { ...app, status };
      }
      return app;
    }));
  };

  const submitReview = (appointmentId: string, rating: number, text: string) => {
    setAppointments(prev => prev.map(app => {
      if (app.id === appointmentId) {
        return {
          ...app,
          review: {
            rating,
            text,
            date: new Date().toISOString().split('T')[0]
          }
        };
      }
      return app;
    }));
  };

  const toggleLikePortfolio = (id: string) => {
    if (!currentUser) return;

    setPortfolio(prev => prev.map(item => {
      if (item.id === id) {
        const hasLiked = item.likedByUserIds.includes(currentUser.id);
        const likedByUserIds = hasLiked
          ? item.likedByUserIds.filter(uid => uid !== currentUser.id)
          : [...item.likedByUserIds, currentUser.id];
        const likes = hasLiked ? item.likes - 1 : item.likes + 1;
        return { ...item, likedByUserIds, likes };
      }
      return item;
    }));
  };

  const updateUserBonus = (userId: string, points: number) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const updated = { ...u, bonusPoints: points };
        if (currentUser && currentUser.id === userId) {
          setCurrentUser(updated);
        }
        return updated;
      }
      return u;
    }));
  };

  return (
    <AppContext.Provider value={{
      language,
      setLanguage,
      currentUser,
      users,
      appointments,
      portfolio,
      services: SERVICES,
      barbers: BARBERS,
      activeTab,
      setActiveTab,
      bookingPrefill,
      setBookingPrefill,
      login,
      register,
      logout,
      createAppointment,
      cancelAppointment,
      updateAppointmentStatus,
      submitReview,
      toggleLikePortfolio,
      updateUserBonus
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
