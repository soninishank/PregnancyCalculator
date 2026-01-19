import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

const resources = {
    en: {
        translation: {
            "welcome": "Welcome",
            "dashboard": "Dashboard",
            "calendar": "Calendar",
            "insights": "Insights",
            "settings": "Settings",
            "period_starts_in": "Period starts in {{days}} days",
            "cycle_day": "Cycle Day",
            "log_today": "Log Today",
        }
    },
    es: {
        translation: {
            "welcome": "Bienvenido",
            "dashboard": "Tablero",
            "calendar": "Calendario",
            "insights": "Perspectivas",
            "settings": "Ajustes",
            "period_starts_in": "El periodo comienza en {{days}} días",
            "cycle_day": "Día del ciclo",
            "log_today": "Registrar hoy",
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: Localization.getLocales()[0].languageCode,
        fallbackLng: 'en',
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;
