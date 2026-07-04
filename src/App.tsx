import React, { useState, useEffect, useRef } from 'react';
import { 
  PenTool, Type, RotateCcw, Trash2, Save, History, BookOpen, Lightbulb, X, Sun, Moon, Check, Sparkles, MessageCircle, FileText, Wand2, Languages
} from 'lucide-react';
import { PanelEvaluasiBawah } from './components/PanelEvaluasiBawah';
import { THEMES, ThemeTopic } from './data';

interface Point { x: number; y: number; }
interface Stroke { points: Point[]; color: string; width: number; }
interface SavedHistoryItem {
  id: string;
  themeId: string;
  themeTitle: string;
  text: string;
  strokes: Stroke[];
  timestamp: string;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<'workspace' | 'history'>('workspace');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => localStorage.getItem('kitabah_dark_mode') === 'true');

  const [selectedThemeId, setSelectedThemeId] = useState<string>(THEMES[0].id);
  const selectedTheme = THEMES.find(t => t.id === selectedThemeId) || THEMES[0];

  const [writingMode, setWritingMode] = useState<'text' | 'draw'>('text');
  const [typedText, setTypedText] = useState('');
  
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [currentStroke, setCurrentStroke] = useState<Stroke | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [historyList, setHistoryList] = useState<SavedHistoryItem[]>([]);
  const [showModel, setShowModel] = useState(false);
  
  // AI State
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<{ type: string, content: string } | null>(null);

  useEffect(() => {
    localStorage.setItem('kitabah_dark_mode', String(isDarkMode));
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDarkMode]);

  useEffect(() => {
    const saved = localStorage.getItem('kitabah_history');
    if (saved) setHistoryList(JSON.parse(saved));
  }, []);

  const saveHistory = () => {
    if (!typedText && strokes.length === 0) return;
    const newItem: SavedHistoryItem = {
      id: Date.now().toString(),
      themeId: selectedTheme.id,
      themeTitle: selectedTheme.titleIndo,
      text: typedText,
      strokes: [...strokes],
      timestamp: new Date().toISOString()
    };
    const updated = [newItem, ...historyList];
    setHistoryList(updated);
    localStorage.setItem('kitabah_history', JSON.stringify(updated));
    alert('Disimpan ke riwayat!');
  };

  const deleteHistory = (id: string) => {
    const updated = historyList.filter(h => h.id !== id);
    setHistoryList(updated);
    localStorage.setItem('kitabah_history', JSON.stringify(updated));
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    setCurrentStroke({
      points: [{ x: clientX - rect.left, y: clientY - rect.top }],
      color: isDarkMode ? '#FFFFFF' : '#000000',
      width: 3
    });
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!currentStroke || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    setCurrentStroke(prev => {
      if (!prev) return prev;
      return { ...prev, points: [...prev.points, { x: clientX - rect.left, y: clientY - rect.top }] };
    });
  };

  const stopDrawing = () => {
    if (currentStroke) {
      setStrokes([...strokes, currentStroke]);
      setCurrentStroke(null);
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const drawStroke = (s: Stroke) => {
      ctx.beginPath();
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      s.points.forEach((p, i) => {
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.stroke();
    };
    strokes.forEach(drawStroke);
    if (currentStroke) drawStroke(currentStroke);
  }, [strokes, currentStroke, isDarkMode]);
  
  const handleAI = async (action: 'evaluate' | 'harakat' | 'suggest' | 'fix' | 'translate') => {
    if (!typedText.trim()) {
      alert("Tulis sesuatu terlebih dahulu.");
      return;
    }
    setAiLoading(true);
    setAiResult(null);
    try {
      const res = await fetch(`/api/ai/${action}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: typedText, theme: selectedTheme.titleArabic })
      });
      const data = await res.json();
      
      if (res.ok) {
        if (action === 'harakat') {
          if (confirm("Apakah kamu ingin mengganti teks saat ini dengan teks berharakat dari AI?")) {
            setTypedText(data.result);
          } else {
             setAiResult({ type: 'Teks Berharakat (AI)', content: data.result });
          }
        } else if (action === 'fix') {
          if (confirm("Apakah kamu ingin mengganti teks saat ini dengan teks yang diperbaiki oleh AI?")) {
            setTypedText(data.result);
          } else {
             setAiResult({ type: 'Koreksi Teks (AI)', content: data.result });
          }
        } else if (action === 'evaluate') {
          setAiResult({ type: 'Evaluasi AI', content: data.result });
        } else if (action === 'suggest') {
          setAiResult({ type: 'Saran Kalimat AI', content: data.result });
        } else if (action === 'translate') {
          setAiResult({ type: 'Terjemahan AI', content: data.result });
        }
      } else {
        alert(data.error || "Terjadi kesalahan pada AI");
      }
    } catch (e) {
      alert("Gagal menghubungi server AI");
    } finally {
      setAiLoading(false);
    }
  };

  const textColor = isDarkMode ? 'text-stone-100' : 'text-stone-900';
  const bgColor = isDarkMode ? 'bg-[#1E1514]' : 'bg-[#FAFAFA]';
  const cardBg = isDarkMode ? 'bg-[#2D211F]' : 'bg-white';
  const borderColor = isDarkMode ? 'border-stone-800' : 'border-stone-200';

  return (
    <div className={`min-h-screen ${bgColor} ${textColor} font-sans transition-colors duration-300 pb-20`}>
      {/* Header */}
      <header className={`${cardBg} border-b ${borderColor} sticky top-0 z-30`}>
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="font-bold text-xl text-rose-500 flex items-center gap-2">
            <PenTool className="w-5 h-5" /> Kitabah Touch
          </h1>
          <div className="flex items-center gap-4">
            <button onClick={() => setActiveTab('workspace')} className={`font-medium ${activeTab === 'workspace' ? 'text-rose-500' : ''}`}>Workspace</button>
            <button onClick={() => setActiveTab('history')} className={`font-medium ${activeTab === 'history' ? 'text-rose-500' : ''}`}>Riwayat</button>
            <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 rounded-full hover:bg-stone-200 dark:hover:bg-stone-800">
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {activeTab === 'workspace' ? (
          <div className="space-y-6">
            {/* Theme Selector */}
            <div className={`p-4 rounded-xl border ${borderColor} ${cardBg}`}>
              <h2 className="text-sm font-bold uppercase mb-3 text-stone-500">Pilih Tema Insya'</h2>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {THEMES.map(t => (
                  <button key={t.id} onClick={() => setSelectedThemeId(t.id)} className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium border flex items-center gap-2 ${selectedThemeId === t.id ? 'bg-rose-500 text-white border-rose-500' : `${borderColor} hover:bg-rose-50 dark:hover:bg-stone-800`}`}>
                    {t.titleIndo}
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${selectedThemeId === t.id ? 'bg-white/20 text-white' : 'bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-400'}`}>
                      {t.grade}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Prompt & Vocab */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className={`p-6 rounded-2xl border ${borderColor} ${cardBg}`}>
                <h2 className="text-2xl font-bold mb-2 text-rose-500 font-arabic" dir="rtl">{selectedTheme.titleArabic}</h2>
                <h3 className="text-lg font-bold mb-4">{selectedTheme.titleIndo}</h3>
                <p className="leading-relaxed mb-6">{selectedTheme.prompt}</p>
                <button onClick={() => setShowModel(!showModel)} className="flex items-center gap-2 text-sm font-bold text-rose-500 hover:text-rose-600">
                  <Lightbulb className="w-4 h-4" /> Contoh Insya' Model & Kesalahan Umum
                </button>
              </div>

              <div className={`p-6 rounded-2xl border ${borderColor} ${cardBg}`}>
                <h3 className="font-bold flex items-center gap-2 mb-4"><BookOpen className="w-4 h-4 text-rose-500" /> Kosakata Bantuan (Al-Mufradat)</h3>
                <div className="grid grid-cols-2 gap-3">
                  {selectedTheme.mufradat.map((v, i) => (
                    <div key={i} className={`p-3 rounded-lg border ${borderColor} bg-stone-50 dark:bg-stone-900`}>
                      <div className="text-lg font-bold font-arabic mb-1 text-right text-rose-500">{v.word}</div>
                      <div className="text-xs font-medium">{v.meaning}</div>
                      <div className="text-[10px] text-stone-500 italic">{v.pronunciation}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Model & Common Errors (Toggle) */}
            {showModel && (
              <div className={`p-6 rounded-2xl border border-amber-200 bg-amber-50 dark:bg-amber-950/20 dark:border-amber-900`}>
                <h4 className="font-bold text-amber-700 dark:text-amber-500 mb-2">Contoh Insya' Model:</h4>
                <p className="font-arabic text-xl text-right leading-loose mb-4" dir="rtl">{selectedTheme.contohInsya}</p>
                <h4 className="font-bold text-amber-700 dark:text-amber-500 mb-2 mt-4">Kesalahan Umum (Nahwu & Sharaf):</h4>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  {selectedTheme.kesalahanUmum.map((err, i) => <li key={i}>{err}</li>)}
                </ul>
              </div>
            )}

            {/* AI Assistant Actions */}
            <div className={`p-4 rounded-xl border border-indigo-200 bg-indigo-50 dark:bg-indigo-950/20 dark:border-indigo-900 flex flex-wrap gap-3 items-center justify-between`}>
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-500" />
                <span className="font-bold text-indigo-700 dark:text-indigo-400">Asisten AI</span>
              </div>
              <div className="flex gap-2 flex-wrap">
                <button 
                  onClick={() => handleAI('evaluate')}
                  disabled={aiLoading}
                  className="flex items-center gap-2 px-3 py-1.5 bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300 rounded-lg text-sm font-medium hover:bg-indigo-200 dark:hover:bg-indigo-800 disabled:opacity-50"
                >
                  <Check className="w-4 h-4" /> Evaluasi Teks
                </button>
                <button 
                  onClick={() => handleAI('suggest')}
                  disabled={aiLoading}
                  className="flex items-center gap-2 px-3 py-1.5 bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300 rounded-lg text-sm font-medium hover:bg-indigo-200 dark:hover:bg-indigo-800 disabled:opacity-50"
                >
                  <Lightbulb className="w-4 h-4" /> Pancingan Ide
                </button>
                <button 
                  onClick={() => handleAI('harakat')}
                  disabled={aiLoading}
                  className="flex items-center gap-2 px-3 py-1.5 bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300 rounded-lg text-sm font-medium hover:bg-indigo-200 dark:hover:bg-indigo-800 disabled:opacity-50"
                >
                  <Type className="w-4 h-4" /> Beri Harakat
                </button>
                <button 
                  onClick={() => handleAI('fix')}
                  disabled={aiLoading}
                  className="flex items-center gap-2 px-3 py-1.5 bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300 rounded-lg text-sm font-medium hover:bg-indigo-200 dark:hover:bg-indigo-800 disabled:opacity-50"
                >
                  <Wand2 className="w-4 h-4" /> Perbaiki Teks
                </button>
                <button 
                  onClick={() => handleAI('translate')}
                  disabled={aiLoading}
                  className="flex items-center gap-2 px-3 py-1.5 bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300 rounded-lg text-sm font-medium hover:bg-indigo-200 dark:hover:bg-indigo-800 disabled:opacity-50"
                >
                  <Languages className="w-4 h-4" /> Terjemahkan
                </button>
              </div>
            </div>

            {/* AI Result Box */}
            {aiResult && (
              <div className="p-4 rounded-xl border border-indigo-200 bg-white dark:bg-stone-900 dark:border-indigo-900 relative">
                <button onClick={() => setAiResult(null)} className="absolute top-4 right-4 p-1 text-stone-400 hover:text-stone-700 dark:hover:text-stone-300">
                  <X className="w-4 h-4" />
                </button>
                <h4 className="font-bold text-indigo-600 dark:text-indigo-400 mb-2">{aiResult.type}</h4>
                <div className="whitespace-pre-wrap text-sm leading-relaxed" dir={['Harakat', 'Koreksi Teks'].includes(aiResult.type) ? 'rtl' : 'ltr'}>
                  {['Harakat', 'Koreksi Teks'].includes(aiResult.type) ? (
                    <span className="font-arabic text-2xl">{aiResult.content}</span>
                  ) : (
                    aiResult.content
                  )}
                </div>
              </div>
            )}

            {/* Editor */}
            <div className={`rounded-2xl border ${borderColor} ${cardBg} overflow-hidden`}>
              <div className={`p-3 border-b ${borderColor} flex items-center justify-between bg-stone-50 dark:bg-stone-900 flex-wrap gap-2`}>
                <div className="flex gap-2">
                  <button onClick={() => setWritingMode('text')} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-bold ${writingMode === 'text' ? 'bg-white dark:bg-stone-800 shadow-sm text-rose-500' : 'text-stone-500 hover:text-stone-700'}`}>
                    <Type className="w-4 h-4" /> Ketik Arab
                  </button>
                  <button onClick={() => setWritingMode('draw')} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-bold ${writingMode === 'draw' ? 'bg-white dark:bg-stone-800 shadow-sm text-rose-500' : 'text-stone-500 hover:text-stone-700'}`}>
                    <PenTool className="w-4 h-4" /> Tulis Tangan
                  </button>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setTypedText(''); setStrokes([]); }} className="p-2 text-stone-400 hover:text-red-500 rounded-lg hover:bg-stone-200 dark:hover:bg-stone-800"><Trash2 className="w-4 h-4" /></button>
                  <button onClick={() => setStrokes(strokes.slice(0, -1))} disabled={writingMode === 'text'} className="p-2 text-stone-400 hover:text-stone-700 rounded-lg hover:bg-stone-200 dark:hover:bg-stone-800 disabled:opacity-50"><RotateCcw className="w-4 h-4" /></button>
                  <button onClick={saveHistory} className="flex items-center gap-2 px-4 py-1.5 bg-rose-500 text-white text-sm font-bold rounded-lg hover:bg-rose-600"><Save className="w-4 h-4" /> Simpan</button>
                </div>
              </div>

              <div className="relative h-[400px]">
                {writingMode === 'text' ? (
                  <textarea 
                    dir="rtl" 
                    value={typedText}
                    onChange={e => setTypedText(e.target.value)}
                    placeholder="اكتب هنا... (Ketik di sini)"
                    className="w-full h-full p-6 bg-transparent resize-none focus:outline-none text-2xl font-arabic leading-loose"
                  />
                ) : (
                  <canvas 
                    ref={canvasRef}
                    width={800} height={400}
                    onMouseDown={startDrawing} onMouseMove={draw} onMouseUp={stopDrawing} onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing} onTouchMove={draw} onTouchEnd={stopDrawing}
                    className="w-full h-full touch-none cursor-crosshair"
                  />
                )}
              </div>
            </div>

            {/* Rubrik */}
            <PanelEvaluasiBawah teksKarangan={typedText} isDarkMode={isDarkMode} />
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold mb-6 text-rose-500">Riwayat Tulisan (History)</h2>
            {historyList.length === 0 ? (
              <p className="text-stone-500 text-center py-10">Belum ada riwayat tulisan.</p>
            ) : (
              historyList.map(h => (
                <div key={h.id} className={`p-4 rounded-xl border ${borderColor} ${cardBg} flex flex-col md:flex-row gap-4 justify-between md:items-center`}>
                  <div>
                    <h3 className="font-bold">{h.themeTitle}</h3>
                    <p className="text-sm text-stone-500">{new Date(h.timestamp).toLocaleString()}</p>
                    <p className="mt-2 text-xl font-arabic" dir="rtl">{h.text.substring(0, 50)}{h.text.length > 50 ? '...' : ''}</p>
                    {h.strokes.length > 0 && <span className="text-xs bg-rose-100 text-rose-700 px-2 py-1 rounded-md mt-2 inline-block">Ada Canvas Tulis Tangan</span>}
                  </div>
                  <button onClick={() => deleteHistory(h.id)} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-lg"><Trash2 className="w-5 h-5" /></button>
                </div>
              ))
            )}
          </div>
        )}
      </main>
    </div>
  );
}
