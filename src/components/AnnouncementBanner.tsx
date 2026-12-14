import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

const AnnouncementBanner = () => {
  const { data } = useQuery({
    queryKey: ["announcement-banner"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_settings")
        .select("key,value")
        .in("key", ["announcement_enabled", "announcement_text"]);
      if (error) throw error;
      const map = Object.fromEntries((data ?? []).map((r) => [r.key, r.value]));
      return { enabled: map.announcement_enabled === "true", text: (map.announcement_text ?? "").trim() };
    },
    staleTime: 60_000,
  });

  if (!data?.enabled || !data.text) return null;
  const items = Array.from({ length: 4 }, (_, i) => (
    <span key={i} className="px-12 whitespace-nowrap">★ {data.text}</span>
  ));

  return (
    <div className="group overflow-hidden bg-foreground text-background py-2 font-body text-sm md:text-base font-medium" role="marquee" aria-label={data.text}>
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] group-active:[animation-play-state:paused]" aria-hidden="true">
        {items}{items.map((el, i) => <span key={`b${i}`} className="px-12 whitespace-nowrap">★ {data.text}</span>)}
      </div>
    </div>
  );
};

export default AnnouncementBanner;
