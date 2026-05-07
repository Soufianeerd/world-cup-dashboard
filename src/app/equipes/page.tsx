"use client";

import React from "react";
import { 
  Users, 
  Search, 
  Star, 
  Zap, 
  Shield, 
  Crosshair, 
  TrendingUp,
  MapPin
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  ResponsiveContainer 
} from "recharts";
import { cn } from "@/lib/utils";

const players = [
  {
    name: "Kylian Mbappé",
    team: "France",
    club: "Real Madrid",
    age: 27,
    status: "Capitaine",
    image: "/api/placeholder/100/100",
    stats: [
      { subject: "Vitesse", value: 98 },
      { subject: "Dribble", value: 92 },
      { subject: "Frappe", value: 94 },
      { subject: "Physique", value: 78 },
      { subject: "Passé", value: 85 },
      { subject: "Mental", value: 90 },
    ]
  },
  {
    name: "Lamine Yamal",
    team: "Espagne",
    club: "FC Barcelone",
    age: 18,
    status: "Prodige",
    image: "/api/placeholder/100/100",
    stats: [
      { subject: "Vitesse", value: 91 },
      { subject: "Dribble", value: 96 },
      { subject: "Frappe", value: 84 },
      { subject: "Physique", value: 65 },
      { subject: "Passé", value: 89 },
      { subject: "Mental", value: 82 },
    ]
  },
  {
    name: "Jude Bellingham",
    team: "Angleterre",
    club: "Real Madrid",
    age: 22,
    status: "Moteur",
    image: "/api/placeholder/100/100",
    stats: [
      { subject: "Vitesse", value: 82 },
      { subject: "Dribble", value: 88 },
      { subject: "Frappe", value: 85 },
      { subject: "Physique", value: 89 },
      { subject: "Passé", value: 91 },
      { subject: "Mental", value: 94 },
    ]
  }
];

export default function EquipesPage() {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Page Header */}
      <header className="space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[10px] font-bold text-blue-600 uppercase tracking-wider">
          Effectifs & Scoutisme 2026
        </div>
        <h1 className="text-5xl font-black text-slate-900 tracking-tight leading-[0.9]">
          Équipes & <span className="text-blue-600 italic">Talents.</span>
        </h1>
        <p className="text-slate-500 font-medium max-w-2xl">
          Analyse approfondie des forces en présence. Des vétérans confirmés aux prodiges émergents qui redéfinissent le football moderne.
        </p>
      </header>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Rechercher un joueur, une équipe ou un club..." 
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium text-sm"
          />
        </div>
        <div className="flex gap-2">
          {["Toutes", "Europe", "Amériques", "Afrique", "Asie"].map((filter) => (
            <button key={filter} className="px-5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all">
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Players Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {players.map((player) => (
          <Card key={player.name} className="overflow-hidden border-none shadow-xl shadow-blue-100 bg-white group flex flex-col">
            <div className="p-8 space-y-6 flex-1">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-slate-100 overflow-hidden border-2 border-white shadow-md">
                    <img src={player.image} alt={player.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-slate-900 leading-tight">{player.name}</h3>
                    <p className="text-xs font-bold text-blue-600 uppercase tracking-widest">{player.team}</p>
                  </div>
                </div>
                <div className="px-3 py-1 rounded-lg bg-slate-50 border border-slate-100 text-[10px] font-black text-slate-400 uppercase">
                  {player.status}
                </div>
              </div>

              {/* Radar Chart for stats */}
              <div className="h-64 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="80%" data={player.stats}>
                    <PolarGrid stroke="#e2e8f0" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} />
                    <Radar
                      name={player.name}
                      dataKey="value"
                      stroke="#2563eb"
                      strokeWidth={3}
                      fill="#3b82f6"
                      fillOpacity={0.15}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Club Actuel</p>
                  <p className="text-sm font-black text-slate-800 flex items-center gap-2">
                    <MapPin className="w-3 h-3 text-blue-500" /> {player.club}
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Âge en 2026</p>
                  <p className="text-sm font-black text-slate-800">{player.age} ans</p>
                </div>
              </div>
            </div>
            
            <button className="w-full py-4 bg-slate-50 border-t border-slate-100 text-xs font-black text-slate-400 uppercase tracking-[2px] hover:bg-blue-600 hover:text-white transition-all group-hover:bg-blue-50 group-hover:text-blue-600">
              Fiche Technique Complète
            </button>
          </Card>
        ))}
      </div>

      {/* Secondary Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: "Buteurs Attendus", val: "3.2", sub: "par match", icon: Crosshair, color: "text-blue-600" },
          { label: "Clean Sheets", val: "42%", sub: "moyenne top 10", icon: Shield, color: "text-emerald-600" },
          { label: "Vitesse Moy.", val: "33.4", sub: "km/h élite", icon: Zap, color: "text-amber-500" },
          { label: "Valeur Marché", val: "4.2B", sub: "euros total", icon: TrendingUp, color: "text-indigo-600" },
        ].map((stat) => (
          <Card key={stat.label} className="p-6 border-slate-200/60 shadow-sm bg-white/50 backdrop-blur-sm">
            <stat.icon className={cn("w-5 h-5 mb-4", stat.color)} />
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-black text-slate-900">{stat.val}</span>
              <span className="text-[10px] font-bold text-slate-400">{stat.sub}</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
