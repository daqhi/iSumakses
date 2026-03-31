"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, Calendar } from "lucide-react";
import { usePostHog } from 'posthog-js/react';
import Image from "next/image";

interface EventProps {
  id: string;
  title: string;
  description: string;
  image: string;
  start_date: string;
}

interface RecentEventsProps {
  events: EventProps[];
  content?: {
    heading: string;
    description: string;
  };
}

export default function RecentEvents({ events, content }: RecentEventsProps) {
  const router = useRouter();
  const posthog = usePostHog();

  if (!events || events.length === 0) return null;

  return (
    <div className="relative py-12 md:py-16 lg:py-20 bg-slate-50/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-12 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-color3"></div>
              <span className="text-color3 font-bold tracking-widest text-xs sm:text-sm uppercase">Latest Updates</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 leading-tight mb-4">
              {content?.heading || "Recent Events"}
            </h2>
            {content?.description && (
              <p className="max-w-2xl text-slate-500 text-sm sm:text-base leading-relaxed font-medium">
                {content.description}
              </p>
            )}
          </div>
          <button
            onClick={() => {
              posthog.capture('view_all_events_clicked');
              router.push('/our-impact');
            }}
            className="flex items-center gap-2 text-color3 bg-color3/10 px-5 py-2.5 rounded-full font-bold hover:bg-color3/20 transition-colors group"
          >
            View All Events
            <ArrowRight className="h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {events.map((event) => {
            const dateObj = new Date(event.start_date);
            const dateStr = dateObj.toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric"
            });

            const fallbackSrc = "/images/fallback-event.jpg";
            const imageSrc = event.image && event.image.trim() !== '' ? event.image : fallbackSrc;

            return (
              <div key={event.id} className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden flex flex-col group hover:-translate-y-2 hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500">
                <div className="relative h-48 sm:h-56 overflow-hidden shrink-0">
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10"></div>
                  <Image
                    src={imageSrc}
                    alt={event.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center shadow-lg z-20">
                    <Calendar className="w-3.5 h-3.5 text-color3 mr-1.5" />
                    <span className="text-xs font-bold text-slate-800">{dateStr}</span>
                  </div>
                </div>
                
                <div className="p-6 sm:p-8 flex flex-col flex-grow">
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-3 line-clamp-2 leading-tight group-hover:text-color3 transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed line-clamp-3 mb-6 flex-grow whitespace-pre-wrap">
                    {event.description}
                  </p>
                  
                  <button 
                    onClick={() => {
                        posthog.capture('recent_event_read_more_clicked', { event_id: event.id });
                        router.push('/our-impact')
                    }}
                    className="mt-auto flex self-start items-center text-sm font-bold text-color3 hover:text-color2 transition-colors uppercase tracking-wider group/btn cursor-pointer"
                  >
                    Read More 
                    <ArrowRight className="ml-2 w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
