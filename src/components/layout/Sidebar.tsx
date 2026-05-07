"use client";

import { Trophy, Users, History, LayoutDashboard, HelpCircle, ArrowRightLeft } from "lucide-react";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Tableau de Bord", href: "/", icon: LayoutDashboard },
  { name: "Équipes & Talents", href: "/equipes", icon: Users },
  { name: "Historique & Arbre", href: "/historique", icon: History },
  { name: "Comparaisons", href: "/comparaison", icon: ArrowRightLeft },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 border-r border-slate-200/60 bg-white/50 backdrop-blur-xl flex flex-col sticky top-0 h-screen">
      <div className="p-8">
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center shadow-lg shadow-blue-200">
            <Trophy className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tighter text-slate-900 leading-none">WC 2026</h1>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-[2px]">Analytics</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          
          // Compute relative paths for static export compatibility (file:///)
          const depth = pathname === '/' ? 0 : pathname.split('/').filter(Boolean).length;
          const prefix = depth === 0 ? './' : '../'.repeat(depth);
          const relativeHref = item.href === '/' ? `${prefix}index.html` : `${prefix}${item.href.substring(1)}/index.html`;

          return (
            <a
              key={item.name}
              href={relativeHref}
              className={cn(
                "group flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all duration-300",
                isActive 
                  ? "bg-blue-600 text-white shadow-xl shadow-blue-200 translate-x-1" 
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <item.icon className={cn("w-5 h-5", isActive ? "text-white" : "text-slate-400 group-hover:text-blue-600")} />
              {item.name}
            </a>
          );
        })}
      </nav>

      <div className="p-6 mt-auto border-t border-slate-100">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-5 text-white relative overflow-hidden group">
          <div className="absolute -top-12 -right-12 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-colors" />
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Support</p>
          <p className="text-xs font-medium text-slate-300 mb-4 leading-relaxed">
            Accédez à la documentation complète des données.
          </p>
          <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-wider hover:text-blue-400 transition-colors">
            En savoir plus <HelpCircle className="w-3 h-3" />
          </button>
        </div>
      </div>
    </aside>
  );
}
