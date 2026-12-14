INSERT INTO public.site_settings (key, value) VALUES ('announcement_enabled','false'),('announcement_text','Le magasin est ouvert tous les dimanches du mois de décembre') ON CONFLICT (key) DO NOTHING;
DROP POLICY IF EXISTS "Public settings are viewable by everyone" ON public.site_settings;
CREATE POLICY "Public settings are viewable by everyone" ON public.site_settings FOR SELECT
USING (key IN ('gallery_video_url','announcement_enabled','announcement_text') OR public.has_role(auth.uid(), 'admin'::app_role));