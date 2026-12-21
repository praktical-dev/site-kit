// Importing the package defines the three custom elements; it exports nothing.
export {};

export interface PrakticalConsentChoice {
	version: string;
	granted: Record<string, boolean>;
	at: number;
}

declare global {
	interface Window {
		prakticalConsent?: {
			get(): PrakticalConsentChoice | null;
			allowed(category: string): boolean;
			open(): void;
		};
	}
	interface WindowEventMap {
		'praktical-consent': CustomEvent<PrakticalConsentChoice>;
	}
}
