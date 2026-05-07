"use client";

import React from "react";
import { Trophy, TrendingUp, Users, Target, ArrowUpRight, PlayCircle, Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

// Mock data for prediction
const prediction2026 = {
  favorite: "France",
  probability: 18.5,
  growth: "+2.4%",
  stats: [
    { label: "Stabilité Effectif", value: "85%", icon: Users },
    { label: "Performance Qualif.", value: "92%", icon: Target },
    { label: "Index Expérience", value: "78", icon: Trophy },
  ]
};

export default function Home() {
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Hero / Header Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[10px] font-bold text-blue-600 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
            Live Prediction Engine 2026
          </div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tight leading-[0.9]">
            Dashboard <span className="text-blue-600 italic">Central.</span>
          </h1>
          <p className="text-slate-500 font-medium max-w-lg">
            Analyse prédictive et monitoring des performances mondiales pour l&apos;édition 2026.
          </p>
        </div>
        
        <div className="flex gap-4">
          <Card className="p-4 bg-white/50 backdrop-blur-sm border-slate-200/60 shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Confiance Modèle</p>
              <p className="text-lg font-black text-slate-900 leading-none">94.2%</p>
            </div>
          </Card>
        </div>
      </header>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Prediction Card - Large */}
        <Card className="lg:col-span-2 overflow-hidden border-none shadow-2xl shadow-blue-100 bg-white group">
          <div className="relative p-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-blue-600/10 transition-colors" />
            
            <div className="flex items-start justify-between relative">
              <div className="space-y-6">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-blue-600 flex items-center gap-2 uppercase tracking-widest">
                    <Star className="w-4 h-4 fill-blue-600" /> Prédicteur de Vainqueur
                  </p>
                  <h2 className="text-7xl font-black text-slate-900 tracking-tighter">
                    {prediction2026.favorite}
                  </h2>
                </div>

                <div className="flex items-center gap-8">
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Probabilité de Victoire</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-black text-slate-900">{prediction2026.probability}%</span>
                      <span className="text-xs font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-md">{prediction2026.growth}</span>
                    </div>
                  </div>
                  <div className="h-10 w-px bg-slate-100" />
                  <button className="h-14 px-8 rounded-2xl bg-slate-900 text-white font-black text-xs uppercase tracking-widest hover:bg-blue-600 transition-all shadow-lg shadow-slate-200 flex items-center gap-3 group/btn">
                    Expliquer le modèle <ArrowUpRight className="w-4 h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                  </button>
                </div>
              </div>

              <div className="hidden md:flex flex-col gap-3">
                {prediction2026.stats.map((stat) => (
                  <div key={stat.label} className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <stat.icon className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[1px] leading-tight">{stat.label}</p>
                      <p className="text-sm font-black text-slate-900 leading-tight">{stat.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="bg-slate-50 px-10 py-6 border-t border-slate-100 flex items-center justify-between">
            <p className="text-xs font-medium text-slate-500">
              Basé sur les données historiques FIFA et les performances actuelles des joueurs.
            </p>
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" />
              ))}
              <div className="w-8 h-8 rounded-full border-2 border-white bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white">
                +12
              </div>
            </div>
          </div>
        </Card>

        {/* Small Stats / Side Cards */}
        <div className="space-y-6">
          <Card className="p-8 bg-blue-600 text-white border-none shadow-xl shadow-blue-200 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
              <PlayCircle className="w-24 h-24" />
            </div>
            <p className="text-[10px] font-bold text-blue-200 uppercase tracking-widest mb-2">Prochain Event</p>
            <h3 className="text-2xl font-black mb-6 leading-tight">Match d&apos;Ouverture <br/> Mexico City</h3>
            <div className="space-y-1">
              <p className="text-3xl font-black tabular-nums">J - 384</p>
              <p className="text-xs font-medium text-blue-100">Compte à rebours lancé</p>
            </div>
          </Card>

          <Card className="p-8 border-slate-200/60 shadow-sm bg-white/50 backdrop-blur-sm">
            <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-6 border-b border-slate-100 pb-4">Top Outsiders</h4>
            <div className="space-y-4">
              {[
                { country: "Espagne", prob: "12.4%", trend: "up" },
                { country: "Brésil", prob: "11.8%", trend: "down" },
                { country: "Angleterre", prob: "9.2%", trend: "stable" },
              ].map((team) => (
                <div key={team.country} className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-700">{team.country}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-black text-slate-900">{team.prob}</span>
                    <div className={cn(
                      "w-1.5 h-1.5 rounded-full",
                      team.trend === "up" ? "bg-emerald-500" : team.trend === "down" ? "bg-rose-500" : "bg-slate-300"
                    )} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
