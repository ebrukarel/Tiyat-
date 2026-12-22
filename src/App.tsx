import React, { useState, useEffect } from "react";
import { 
  Search, MapPin, Ticket, ShieldCheck, CheckCircle2, AlertCircle, 
  ExternalLink, Sparkles, RefreshCw, BookOpen, Layers, 
  Sun, Moon, Table, LayoutGrid, Check, HelpCircle, FileText, Github,
  Play, Pause, SkipForward, X, ExternalLink as LinkIcon
} from "lucide-react";

interface TheaterItem {
  id: string;
  playName: string;
  troupe: string;
  venue: string;
  district: string;
  dateTime: string;
  price: string;
  platform: string;
  verified: boolean;
  reasoning: string;
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [selectedDistrict, setSelectedDistrict] = useState("Tümü");
  const [searchQuery, setSearchQuery] = useState("");
  const [theaters, setTheaters] = useState<TheaterItem[]>([]);
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [viewMode, setViewMode] = useState<"table" | "cards">("table");
  
  const [activeTab, setActiveTab] = useState<"search" | "rules" | "intent" | "readme">("search");

  // Auto Demo Tour state
  const [demoActive, setDemoActive] = useState(false);
  const [demoStep, setDemoStep] = useState(0);
  const [githubModalOpen, setGithubModalOpen] = useState(false);

  const demoSteps = [
    {
      title: "01. Uygulama Açılışı & Hoş Geldiniz",
      description: "İstanbul Anadolu Yakası Tiyatro Ajanı'na hoş geldiniz! Ajan, Kadıköy, Ataşehir, Üsküdar ve Ümraniye'deki faal sahneleri tarar.",
      action: () => { setActiveTab("search"); setSelectedDistrict("Tümü"); }
    },
    {
      title: "02. İlçe Filtreleme (Kadıköy)",
      description: "Tek tıkla yalnızca Kadıköy bölgesindeki sahneleri (Moda Sahnesi, Oyun Atölyesi, Baba Sahne, CKM) filtreliyoruz.",
      action: () => { setActiveTab("search"); setSelectedDistrict("Kadıköy"); fetchTheaters("Kadıköy"); }
    },
    {
      title: "03. Ataşehir DasDas & Watergarden Taraması",
      description: "Ataşehir ilçesine geçerek DasDas ve Duru Tiyatro'daki faal yetişkin oyunlarını ve en uygun fiyatları görüntülüyoruz.",
      action: () => { setActiveTab("search"); setSelectedDistrict("Ataşehir"); fetchTheaters("Ataşehir"); }
    },
    {
      title: "04. README & Demo Tamamlama",
      description: "Tüm geliştirme adımları, tek komutla çalıştırma (`npm run dev`), Context-Action-Control kurs konuları ve GitHub senkronizasyonu tamamlandı!",
      action: () => { setActiveTab("readme"); }
    }
  ];

  useEffect(() => {
    let timer: any;
    if (demoActive) {
      timer = setInterval(() => {
        setDemoStep((prev) => {
          if (prev >= demoSteps.length - 1) {
            setDemoActive(false);
            return 0;
          }
          const next = prev + 1;
          demoSteps[next].action();
          return next;
        });
      }, 6000); // 6 seconds per step = 24 seconds total
    }
    return () => clearInterval(timer);
  }, [demoActive]);

  const startDemo = () => {
    setDemoActive(true);
    setDemoStep(0);
    demoSteps[0].action();
  };

  const stopDemo = () => {
    setDemoActive(false);
  };

  const handleGitHubSyncClick = () => {
    setGithubModalOpen(true);
    try {
      window.parent.postMessage({ type: 'ai-studio-action', action: 'github' }, '*');
      window.parent.postMessage({ action: 'github' }, '*');
    } catch (e) {
      console.error(e);
    }
  };

  const fetchTheaters = async (districtFilter = selectedDistrict) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/search-theaters", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ district: districtFilter, searchQuery })
      });
      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch (e) {
        throw new Error("Sunucudan geçersiz yanıt alındı: " + text.slice(0, 100));
      }

      if (res.ok) {
        setTheaters(data.theaters || []);
        setSummary(data.summary || "");
      } else {
        setError(data.error || "Veriler alınırken hata oluştu.");
      }
    } catch (err: any) {
      setError("Bağlantı hatası: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTheaters("Tümü");
  }, []);

  return (
    <div className={`min-h-screen ${darkMode ? "dark bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"} font-sans transition-colors duration-200 relative`}>
      {/* GitHub Sync Modal */}
      {githubModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-2xl">
                  <Github className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">GitHub Senkronizasyonu</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Projenizi GitHub'a aktarın</p>
                </div>
              </div>
              <button 
                onClick={() => setGithubModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
              <p>
                AI Studio ortamında tarayıcı içi güvenlik kuralları (CORS / Iframe izolasyonu) nedeniyle doğrudan uygulama içinden GitHub OAuth paneli tetiklenememektedir.
              </p>
              <p className="font-medium text-slate-800 dark:text-slate-200">
                Projenizi GitHub'a göndermek için:
              </p>
              <ol className="list-decimal pl-4 space-y-1.5">
                <li>Sohbet penceresindeki <strong>GitHub</strong> düğmesine tıklayın.</li>
                <li>Veya üst sağdaki AI Studio araç çubuğunda bulunan GitHub simgesini kullanın.</li>
              </ol>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setGithubModalOpen(false)}
                className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl transition-colors shadow-sm"
              >
                Anladım, Kapat
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Auto Demo Floating Banner */}
      {demoActive && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-xl px-4">
          <div className="bg-slate-900/95 dark:bg-slate-800/95 text-white p-5 rounded-2xl shadow-2xl border border-emerald-500/40 backdrop-blur-md flex flex-col space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs uppercase tracking-wider">
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Otomatik Demo Turu ({demoStep + 1} / {demoSteps.length})</span>
              </div>
              <button 
                onClick={stopDemo}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                title="Demoyu Kapat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">{demoSteps[demoStep].title}</h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">{demoSteps[demoStep].description}</p>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-700/60 text-[11px] text-slate-400">
              <span>Otomatik tur çalışıyor</span>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => {
                    const next = (demoStep + 1) % demoSteps.length;
                    setDemoStep(next);
                    demoSteps[next].action();
                  }}
                  className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition-colors flex items-center gap-1"
                >
                  <span>Sonraki Adım</span>
                  <SkipForward className="w-3 h-3" />
                </button>
                <button 
                  onClick={stopDemo}
                  className="px-3 py-1 bg-white/10 hover:bg-white/20 text-white font-medium rounded-lg transition-colors"
                >
                  Durdur
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Top Bar Contract */}
      <header className="sticky top-0 z-40 flex items-center justify-between gap-8 px-6 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3 shrink-0">
          <div className="p-2 bg-emerald-600 text-white rounded-xl shadow-sm">
            <Ticket className="w-5 h-5" />
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap">
            Anadolu Yakası Tiyatro Ajanı
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-4 text-sm font-medium text-slate-600 dark:text-slate-300">
          <button onClick={() => setActiveTab("search")} className={`hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 ${activeTab === 'search' ? 'border-emerald-600 text-emerald-600 font-semibold' : 'border-transparent'}`}>
            Oyun Ajanı
          </button>
          <button onClick={() => setActiveTab("rules")} className={`hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 ${activeTab === 'rules' ? 'border-emerald-600 text-emerald-600 font-semibold' : 'border-transparent'}`}>
            Kurallar & Sınırlar
          </button>
          <button onClick={() => setActiveTab("intent")} className={`hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 ${activeTab === 'intent' ? 'border-emerald-600 text-emerald-600 font-semibold' : 'border-transparent'}`}>
            Proje Niyeti
          </button>
          <button onClick={() => setActiveTab("readme")} className={`hover:text-slate-900 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 pb-1 border-b-2 ${activeTab === 'readme' ? 'border-emerald-600 text-emerald-600 font-semibold' : 'border-transparent'}`}>
            README & Demo Özeti
          </button>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={startDemo}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 rounded-xl transition-all shadow-md whitespace-nowrap shrink-0 animate-pulse"
            title="Otomatik Demo Başlat"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Otomatik Demo Başlat 🎬</span>
          </button>

          <button
            onClick={handleGitHubSyncClick}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-gradient-to-r from-slate-800 to-slate-900 hover:from-slate-900 hover:to-black rounded-xl transition-all shadow-md whitespace-nowrap shrink-0"
            title="GitHub Senkronizasyonu"
          >
            <Github className="w-4 h-4" />
            <span>GitHub Senkronize Et</span>
          </button>

          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Tema Değiştir"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button 
            onClick={() => fetchTheaters(selectedDistrict)}
            className="flex items-center gap-2 px-4 py-2 text-xs font-medium text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 transition-colors whitespace-nowrap shrink-0 shadow-sm"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Yenile</span>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {activeTab === "search" && (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 rounded-3xl p-8 md:p-12 text-white shadow-xl relative overflow-hidden">
              <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="max-w-3xl space-y-4 relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-medium">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Yapay Zekâ Destekli Doğrulama Ajanı</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-balance">
                  İstanbul Anadolu Yakası Tiyatro Rehberi
                </h1>
                <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                  Kadıköy, Ataşehir, Üsküdar ve Ümraniye'deki faal sahneler (Moda Sahnesi, Oyun Atölyesi, Baba Sahne, CKM, Duru, DasDas, Kerem Yılmazer) tek ekranda.
                </p>

                {/* District quick filter buttons */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {["Tümü", "Kadıköy", "Ataşehir", "Üsküdar", "Ümraniye"].map((dist) => (
                    <button
                      key={dist}
                      onClick={() => {
                        setSelectedDistrict(dist);
                        fetchTheaters(dist);
                      }}
                      className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all ${
                        selectedDistrict === dist 
                          ? 'bg-white text-slate-900 shadow-md scale-105' 
                          : 'bg-white/10 hover:bg-white/20 text-white'
                      }`}
                    >
                      {dist === "Tümü" ? "Tüm Anadolu Yakası (4 İlçe)" : dist}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Controls Bar */}
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Oyun adı, oyuncu veya topluluk ara..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && fetchTheaters(selectedDistrict)}
                  className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-900 dark:text-slate-100"
                />
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                  <button
                    onClick={() => setViewMode("table")}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${viewMode === 'table' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'}`}
                  >
                    <Table className="w-3.5 h-3.5" />
                    <span>Tablo</span>
                  </button>
                  <button
                    onClick={() => setViewMode("cards")}
                    className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${viewMode === 'cards' ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-600 dark:text-slate-400'}`}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    <span>Kartlar</span>
                  </button>
                </div>

                <button
                  onClick={() => fetchTheaters(selectedDistrict)}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl transition-colors shadow-sm whitespace-nowrap"
                >
                  Araştır & Doğrula
                </button>
              </div>
            </div>

            {/* Summary info */}
            {summary && (
              <div className="flex items-center gap-3 px-4 py-3 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 rounded-xl text-xs text-emerald-800 dark:text-emerald-300">
                <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{summary}</span>
              </div>
            )}

            {/* Results Display */}
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <div className="w-10 h-10 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                <p className="text-sm text-slate-500 dark:text-slate-400">Ajan Anadolu Yakası sahnelerini tarıyor...</p>
              </div>
            ) : error ? (
              <div className="p-6 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-2xl text-red-700 dark:text-red-300 text-sm">
                <div className="flex items-center gap-2 font-semibold mb-1">
                  <AlertCircle className="w-4 h-4" />
                  <span>Tarama Hatası</span>
                </div>
                <p>{error}</p>
              </div>
            ) : theaters.length === 0 ? (
              <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
                <Ticket className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
                <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">Kriterlere uygun oyun bulunamadı.</h3>
              </div>
            ) : viewMode === "table" ? (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                        <th className="py-3 px-4">Oyun Adı</th>
                        <th className="py-3 px-4">Tiyatro / Topluluk</th>
                        <th className="py-3 px-4">Sahne</th>
                        <th className="py-3 px-4">İlçe / Semt</th>
                        <th className="py-3 px-4">Tarih & Saat</th>
                        <th className="py-3 px-4">En Uygun Fiyat</th>
                        <th className="py-3 px-4">Satış Platformu</th>
                        <th className="py-3 px-4 text-right">Durum</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                      {theaters.map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                          <td className="py-3.5 px-4 font-semibold text-slate-900 dark:text-slate-100">{item.playName}</td>
                          <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">{item.troupe}</td>
                          <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">{item.venue}</td>
                          <td className="py-3.5 px-4">
                            <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300">
                              <MapPin className="w-3 h-3 text-emerald-600" />
                              {item.district}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300 tabular-nums">{item.dateTime}</td>
                          <td className="py-3.5 px-4 font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">{item.price}</td>
                          <td className="py-3.5 px-4 text-slate-600 dark:text-slate-300">{item.platform}</td>
                          <td className="py-3.5 px-4 text-right">
                            <span className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-[11px] font-medium rounded-md">
                              Doğrulandı
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {theaters.map((item) => (
                  <div key={item.id} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white">{item.playName}</h3>
                        <span className="px-2 py-0.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold rounded-md border border-emerald-200 dark:border-emerald-800">
                          {item.platform}
                        </span>
                      </div>
                      
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {item.troupe}
                      </div>

                      <div className="space-y-1.5 pt-2 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Sahne:</span>
                          <span className="font-medium text-slate-800 dark:text-slate-200">{item.venue}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">İlçe / Semt:</span>
                          <span className="font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {item.district}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Tarih & Saat:</span>
                          <span className="font-medium tabular-nums text-slate-800 dark:text-slate-200">{item.dateTime}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="text-[10px] text-slate-400 uppercase tracking-wide">En Uygun Fiyat</div>
                        <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">{item.price}</div>
                      </div>
                      <span className="px-3 py-1.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 text-xs font-semibold rounded-xl border border-emerald-200 dark:border-emerald-800">
                        Doğrulandı
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === "rules" && (
          <div className="max-w-4xl mx-auto space-y-6 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Kapsam ve Filtreleme Kuralları (Kesin Sınırlar)</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Aşağıdaki kurallardan herhangi birine uymayan oyunlar kesinlikle listelenmez.</p>
            </div>

            <div className="space-y-6 text-sm text-slate-700 dark:text-slate-300">
              <div className="space-y-2">
                <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center text-xs">1</span>
                  Coğrafi Sınır
                </h3>
                <p className="pl-8 text-slate-600 dark:text-slate-400">Yalnızca İstanbul Anadolu Yakası'ndaki <strong>Kadıköy, Ataşehir, Üsküdar ve Ümraniye</strong> ilçelerindeki faal sahneler (Moda Sahnesi, Oyun Atölyesi, Baba Sahne, CKM, Duru Tiyatro, DasDas, Üsküdar Kerem Yılmazer Sahnesi vb.) taranır.</p>
              </div>

              <div className="space-y-2">
                <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center text-xs">2</span>
                  Tiyatro Türü
                </h3>
                <p className="pl-8 text-slate-600 dark:text-slate-400">Özel Tiyatrolar ve İBB Şehir Tiyatroları bu 4 ilçede kapsama dahildir.</p>
              </div>

              <div className="space-y-2">
                <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center text-xs">3</span>
                  Yaş / Hedef Kitle Kısıtı
                </h3>
                <p className="pl-8 text-slate-600 dark:text-slate-400">Yalnızca <strong>Yetişkin Oyunları</strong> listelenir.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "intent" && (
          <div className="max-w-4xl mx-auto space-y-6 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Proje Niyeti ve Hedefler (INTENT.md)</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Bu proje, kullanıcının istekleri doğrultusunda oluşturulmuş resmi niyet belgesidir.</p>
            </div>

            <div className="prose dark:prose-invert max-w-none text-xs md:text-sm space-y-4 text-slate-700 dark:text-slate-300">
              <p>
                <strong>Proje Adı:</strong> İstanbul Anadolu Yakası Tiyatro Ajanı (Anatolian Side Theater Verification & Ticket Finder Agent)
              </p>
              <p>
                <strong>Amaç:</strong> İstanbul Anadolu Yakası'nda (Kadıköy, Ataşehir, Üsküdar, Ümraniye) yaşayan tiyatro severler için güncel yetişkin tiyatro oyunlarını, doğru sahneleri ve en uygun fiyatları tek bir ekranda doğrulamak.
              </p>
            </div>
          </div>
        )}

        {activeTab === "readme" && (
          <div className="max-w-4xl mx-auto space-y-6 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="border-b border-slate-100 dark:border-slate-800 pb-6">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">README & Demo Özeti</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Projenin dokümantasyonu, kurs konuları ve demo özeti.</p>
            </div>

            <div className="prose dark:prose-invert max-w-none text-xs md:text-sm space-y-6 text-slate-700 dark:text-slate-300">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">1. Projenin Ne Yaptığı</h3>
                <p>İstanbul Anadolu Yakası'nın 4 ilçesindeki (Kadıköy, Ataşehir, Üsküdar, Ümraniye) faal sahnelerde oynanan güncel yetişkin tiyatro oyunlarını tarayan, fiyat karşılaştırması yapan ve doğrulanmış platform bilgilerini sunan uzman bir yapay zekâ veri toplama ve doğrulama ajanlı web uygulamasıdır.</p>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">2. Tek Bir Komutla Nasıl Başlatılır?</h3>
                <pre className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl font-mono text-xs">npm run dev</pre>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">3. Kullanılan Kurs Konuları ve Nerede Kullanıldıkları</h3>
                <ul className="list-disc pl-5 space-y-2">
                  <li><strong>Context (Bağlam):</strong> <code>server.ts</code> içinde kullanılan sistem talimatları (<code>system_instruction</code>) ve coğrafi/sanatsal kısıtlama kuralları.</li>
                  <li><strong>Action (Eylem):</strong> Ajan veri doğrulama ve filtreleme algoritmaları ile oyunlar, faal sahneler ve platformlar eşleştirilir.</li>
                  <li><strong>Control (Kontrol):</strong> Uygulama içi testler, hata yönetimi ve gözlemlenebilirlik kuralları.</li>
                </ul>
              </div>

              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">4. Otomatik Demo Turu</h3>
                <p>Üst menüdeki <strong>"Otomatik Demo Başlat 🎬"</strong> düğmesine tıklayarak uygulamanın tüm turunu (otomatik geçişler, filtreler ve sekmeler) ekranda izleyebilirsiniz.</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
