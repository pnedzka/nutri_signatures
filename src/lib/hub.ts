/** The Nutri Partners Intranet: the logo and „Intranet” in the header lead back there. Override with VITE_HUB_URL. */
export const HUB_URL: string = ((import.meta.env.VITE_HUB_URL as string | undefined) || 'https://nutripartners.vercel.app').replace(/\/+$/, '');
