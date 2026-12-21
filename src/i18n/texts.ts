// Every text the components show, per language. A site picks the language
// with the `lang` attribute, or gets its page's <html lang>. Hebrew texts avoid
// dashes, which read as machine-written there.
export type Lang = 'en' | 'he' | 'es' | 'ru';

export const RTL: Lang[] = ['he'];

export const TEXTS = {
	en: {
		credit: {
			builtBy: 'Built by',
			newTab: '(opens in a new tab)'
		},
		consent: {
			title: 'Cookies on this site',
			text: 'We use essential cookies to make the site work. With your consent we also use analytics, to see how the site is used and make it better.',
			policy: 'Cookie notice',
			acceptAll: 'Accept all',
			essentialOnly: 'Essential only',
			customize: 'Customize',
			settingsTitle: 'Your cookie choices',
			settingsText: 'Choose which cookies we may use. You can change this at any time from "Cookie settings" at the bottom of the page.',
			save: 'Save my choices',
			close: 'Close',
			alwaysOn: 'Always on',
			categories: {
				essential: ['Essential', 'Needed for the site to work, such as remembering this choice. They track nothing.'],
				analytics: ['Analytics', 'Count visits and show how the site is used, so we can improve it.'],
				marketing: ['Marketing', 'Measure our ads and show you relevant ones on other sites.']
			}
		},
		a11y: {
			title: 'Accessibility',
			open: 'Open the accessibility menu',
			close: 'Close',
			fontSize: 'Text size',
			smaller: 'Smaller text',
			larger: 'Larger text',
			reset: 'Reset',
			contrast: 'High contrast',
			grayscale: 'Grayscale',
			links: 'Highlight links',
			readable: 'Readable font',
			animations: 'Stop animations',
			cursor: 'Big cursor',
			spacing: 'Line spacing',
			guide: 'Reading guide',
			focus: 'Focus outline',
			images: 'Hide images',
			resetAll: 'Reset all',
			statement: 'Accessibility statement'
		}
	},
	he: {
		credit: {
			builtBy: 'נבנה על ידי',
			newTab: '(נפתח בלשונית חדשה)'
		},
		consent: {
			title: 'עוגיות באתר',
			text: 'אנחנו משתמשים בעוגיות חיוניות כדי שהאתר יעבוד. בהסכמתך נשתמש גם בעוגיות סטטיסטיקה, כדי לראות איך משתמשים באתר ולשפר אותו.',
			policy: 'מדיניות עוגיות',
			acceptAll: 'אישור הכל',
			essentialOnly: 'חיוניות בלבד',
			customize: 'התאמה אישית',
			settingsTitle: 'הבחירות שלך',
			settingsText: 'בחרו באילו עוגיות נוכל להשתמש. אפשר לשנות זאת בכל עת דרך "הגדרות עוגיות" בתחתית העמוד.',
			save: 'שמירת הבחירות',
			close: 'סגירה',
			alwaysOn: 'תמיד פעיל',
			categories: {
				essential: ['חיוניות', 'נדרשות כדי שהאתר יעבוד, למשל כדי לזכור את הבחירה הזו. הן לא עוקבות אחרי דבר.'],
				analytics: ['סטטיסטיקה', 'סופרות ביקורים ומראות איך משתמשים באתר, כדי שנוכל לשפר אותו.'],
				marketing: ['שיווק', 'מודדות את הפרסומות שלנו ומציגות לך פרסומות רלוונטיות באתרים אחרים.']
			}
		},
		a11y: {
			title: 'נגישות',
			open: 'פתיחת תפריט הנגישות',
			close: 'סגירה',
			fontSize: 'גודל טקסט',
			smaller: 'הקטנת טקסט',
			larger: 'הגדלת טקסט',
			reset: 'איפוס',
			contrast: 'ניגודיות גבוהה',
			grayscale: 'גווני אפור',
			links: 'הדגשת קישורים',
			readable: 'גופן קריא',
			animations: 'עצירת אנימציות',
			cursor: 'סמן גדול',
			spacing: 'ריווח שורות',
			guide: 'סרגל קריאה',
			focus: 'הדגשת מיקוד',
			images: 'הסתרת תמונות',
			resetAll: 'איפוס הכל',
			statement: 'הצהרת נגישות'
		}
	},
	es: {
		credit: {
			builtBy: 'Hecho por',
			newTab: '(se abre en una pestaña nueva)'
		},
		consent: {
			title: 'Cookies en este sitio',
			text: 'Usamos cookies esenciales para que el sitio funcione. Con tu consentimiento también usamos cookies de analítica, para ver cómo se usa el sitio y mejorarlo.',
			policy: 'Política de cookies',
			acceptAll: 'Aceptar todas',
			essentialOnly: 'Solo esenciales',
			customize: 'Personalizar',
			settingsTitle: 'Tus preferencias de cookies',
			settingsText: 'Elige qué cookies podemos usar. Puedes cambiarlo en cualquier momento desde "Configuración de cookies", al pie de la página.',
			save: 'Guardar mis preferencias',
			close: 'Cerrar',
			alwaysOn: 'Siempre activas',
			categories: {
				essential: ['Esenciales', 'Necesarias para que el sitio funcione, como recordar esta elección. No rastrean nada.'],
				analytics: ['Analítica', 'Cuentan las visitas y muestran cómo se usa el sitio, para mejorarlo.'],
				marketing: ['Marketing', 'Miden nuestros anuncios y te muestran anuncios relevantes en otros sitios.']
			}
		},
		a11y: {
			title: 'Accesibilidad',
			open: 'Abrir el menú de accesibilidad',
			close: 'Cerrar',
			fontSize: 'Tamaño del texto',
			smaller: 'Texto más pequeño',
			larger: 'Texto más grande',
			reset: 'Restablecer',
			contrast: 'Alto contraste',
			grayscale: 'Escala de grises',
			links: 'Resaltar enlaces',
			readable: 'Fuente legible',
			animations: 'Detener animaciones',
			cursor: 'Cursor grande',
			spacing: 'Interlineado',
			guide: 'Guía de lectura',
			focus: 'Resaltar el foco',
			images: 'Ocultar imágenes',
			resetAll: 'Restablecer todo',
			statement: 'Declaración de accesibilidad'
		}
	},
	ru: {
		credit: {
			builtBy: 'Сделано в',
			newTab: '(откроется в новой вкладке)'
		},
		consent: {
			title: 'Файлы cookie на сайте',
			text: 'Мы используем необходимые файлы cookie, чтобы сайт работал. С вашего согласия мы также используем аналитику, чтобы видеть, как используется сайт, и улучшать его.',
			policy: 'Политика cookie',
			acceptAll: 'Принять все',
			essentialOnly: 'Только необходимые',
			customize: 'Настроить',
			settingsTitle: 'Ваш выбор файлов cookie',
			settingsText: 'Выберите, какие файлы cookie мы можем использовать. Изменить выбор можно в любой момент в «Настройках cookie» внизу страницы.',
			save: 'Сохранить выбор',
			close: 'Закрыть',
			alwaysOn: 'Всегда включены',
			categories: {
				essential: ['Необходимые', 'Нужны для работы сайта, например чтобы запомнить этот выбор. Ничего не отслеживают.'],
				analytics: ['Аналитика', 'Считают посещения и показывают, как используется сайт, чтобы мы могли его улучшать.'],
				marketing: ['Маркетинг', 'Измеряют нашу рекламу и показывают вам подходящую рекламу на других сайтах.']
			}
		},
		a11y: {
			title: 'Доступность',
			open: 'Открыть меню доступности',
			close: 'Закрыть',
			fontSize: 'Размер текста',
			smaller: 'Уменьшить текст',
			larger: 'Увеличить текст',
			reset: 'Сбросить',
			contrast: 'Высокий контраст',
			grayscale: 'Оттенки серого',
			links: 'Выделить ссылки',
			readable: 'Читаемый шрифт',
			animations: 'Остановить анимацию',
			cursor: 'Большой курсор',
			spacing: 'Межстрочный интервал',
			guide: 'Линейка для чтения',
			focus: 'Выделение фокуса',
			images: 'Скрыть изображения',
			resetAll: 'Сбросить все',
			statement: 'Заявление о доступности'
		}
	}
} as const;

export function pickLang(wanted?: string | null): Lang {
	const code = (wanted || document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
	return (code in TEXTS ? code : 'en') as Lang;
}
