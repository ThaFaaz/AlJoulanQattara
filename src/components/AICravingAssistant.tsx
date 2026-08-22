import React, { useState } from 'react';
import { Sparkles, Send, Bot, Utensils, X, Plus, Check } from 'lucide-react';
import { MenuItem, CartItem } from '../types';
import { MENU_ITEMS } from '../data/menuData';

interface AICravingAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'en' | 'ar';
  onAddToCart: (item: CartItem) => void;
}

export const AICravingAssistant: React.FC<AICravingAssistantProps> = ({
  isOpen,
  onClose,
  language,
  onAddToCart,
}) => {
  const isAr = language === 'ar';

  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [aiResult, setAiResult] = useState<{
    recommendation: string;
    suggestedItems: string[];
    totalEstimatedAED: number;
  } | null>(null);
  const [addedAll, setAddedAll] = useState(false);

  if (!isOpen) return null;

  const quickPrompts = [
    {
      labelEn: "🌶️ Spicy late night craving under 20 AED",
      labelAr: "🌶️ وجبة حارة بعد منتصف الليل بأقل من 20 درهم",
      text: "I have 20 AED and want something very spicy, crispy with fries and a hot karak tea after midnight."
    },
    {
      labelEn: "🥤 Refreshing cold smoothie & light roll",
      labelAr: "🥤 عصير طازج وسموذي منعش مع سندويش خفيف",
      text: "I want a refreshing tropical fruit juice like Abood and a light flavorful wrap."
    },
    {
      labelEn: "🍔 Heavy dinner combo with loaded fries",
      labelAr: "🍔 عشاء دسم مع برجر وبطاطا بالجبنة",
      text: "I am really hungry, suggest a loaded double burger, cheesy fries and a big drink."
    },
    {
      labelEn: "👥 Late night group snacks for 3 people",
      labelAr: "👥 وجبات خفيفة وسناكات لـ 3 أشخاص",
      text: "We are 3 friends hanging out in Al Ain, suggest a great combo of wraps, club sandwiches, wedges and karak."
    }
  ];

  const handleAskAI = async (customText?: string) => {
    const textToSend = customText || prompt;
    if (!textToSend.trim()) return;

    setLoading(true);
    setAiResult(null);
    setAddedAll(false);

    try {
      const response = await fetch('/api/gemini/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: textToSend,
          language,
        }),
      });
      const data = await response.json();
      setAiResult(data);
    } catch (err) {
      setAiResult({
        recommendation: isAr
          ? "ننصحك بوجبة مطافي سبيشل مع بطاطس مقلية وجبنة شيدر، مع كأس شاي كرك بالزعفران!"
          : "We recommend our bestselling Mathafi Special Porotta Wrap paired with crispy Potato Wedges and hot Saffron Karak Tea!",
        suggestedItems: ["Mathafi Special", "Potato Wedges Cup", "Saffron Karak Tea"],
        totalEstimatedAED: 25
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddAllSuggested = () => {
    if (!aiResult || !aiResult.suggestedItems) return;

    aiResult.suggestedItems.forEach((itemName) => {
      // Find matching item in menu
      const match = MENU_ITEMS.find(
        (m) =>
          m.nameEn.toLowerCase().includes(itemName.toLowerCase()) ||
          itemName.toLowerCase().includes(m.nameEn.toLowerCase()) ||
          m.id.includes(itemName.toLowerCase().replace(/\s+/g, '-'))
      );

      if (match) {
        onAddToCart({
          cartItemId: `${match.id}-${Date.now()}-${Math.random()}`,
          item: match,
          quantity: 1,
          selectedBread: match.breadOptions ? match.breadOptions[0] : undefined,
          selectedOptions: [],
          spiceLevel: match.spicy ? 'Medium' : undefined,
          itemTotal: match.price,
        });
      }
    });

    setAddedAll(true);
    setTimeout(() => setAddedAll(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#0F0F0F] border border-white/20 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        
        {/* Header */}
        <div className="bg-[#121212] text-white p-6 border-b border-white/10 relative">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/60 hover:text-[#C5A059] w-8 h-8 flex items-center justify-center cursor-pointer border border-white/10 hover:border-[#C5A059]"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="flex items-center gap-4">
            <div className="w-11 h-11 border border-[#C5A059] bg-[#1a1a1a] flex items-center justify-center text-[#C5A059]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif-luxury text-xl text-white flex items-center gap-2">
                <span>{isAr ? 'مستشار الشهية والوجبات الذكي' : 'Al Joulan Craving AI'}</span>
              </h3>
              <p className="text-xs text-[#C5A059] font-light mt-0.5">
                {isAr
                  ? 'أخبرنا بميزانيتك أو مزاجك، وسيقترح لك شيف الجولان الخلطة المثالية'
                  : 'Tell us your craving, budget, or mood — get tailored Al Ain cafeteria suggestions instantly.'}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          
          {/* Quick Prompt Presets */}
          <div className="space-y-2">
            <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#C5A059]">
              {isAr ? 'أفكار واقتراحات سريعة:' : 'Quick Craving Starters:'}
            </label>
            <div className="grid grid-cols-1 gap-2">
              {quickPrompts.map((qp, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setPrompt(qp.text);
                    handleAskAI(qp.text);
                  }}
                  className="text-left p-3 bg-[#141414] hover:bg-[#1a1a1a] border border-white/10 hover:border-[#C5A059]/40 text-xs font-light text-[#E5E5E5] transition-colors flex items-center justify-between cursor-pointer"
                >
                  <span>{isAr ? qp.labelAr : qp.labelEn}</span>
                  <span className="text-[#C5A059] font-mono ml-2">➔</span>
                </button>
              ))}
            </div>
          </div>

          {/* Prompt Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAskAI();
            }}
            className="space-y-2"
          >
            <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#C5A059]">
              {isAr ? 'أو اكتب ما تشتهيه الآن:' : 'Or describe your taste:'}
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={isAr ? 'مثال: معي 15 درهم وأريد ساندويش حار جداً مع كرك...' : 'e.g. 25 AED budget for 2 people wanting crispy chicken & juice'}
                className="flex-1 px-3.5 py-2.5 bg-[#141414] border border-white/15 text-xs text-[#E5E5E5] placeholder-[#E5E5E5]/30 focus:border-[#C5A059] focus:outline-hidden"
              />
              <button
                type="submit"
                disabled={loading || !prompt.trim()}
                className="px-4 py-2.5 bg-[#C5A059] hover:bg-[#d4b472] disabled:opacity-50 text-black font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer shadow-md"
              >
                {loading ? (
                  <span className="animate-spin text-xs">⌛</span>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>{isAr ? 'اسأل' : 'Suggest'}</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* AI Result Card */}
          {loading && (
            <div className="p-6 bg-[#141414] border border-white/10 text-center space-y-3">
              <div className="w-8 h-8 border-2 border-[#C5A059] border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-xs font-mono text-[#C5A059]">
                {isAr ? 'شيف الجولان يجهز لك أفضل اقتراح...' : 'Chef is calculating the best combination for you...'}
              </p>
            </div>
          )}

          {aiResult && (
            <div className="p-5 bg-[#141414] border border-[#C5A059]/40 space-y-4 text-xs">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 border border-[#C5A059] bg-[#0F0F0F] text-[#C5A059] flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif-luxury text-base text-white">
                    {isAr ? 'اقتراح شيف الجولان:' : "Al Joulan Chef's Choice:"}
                  </h4>
                  <p className="text-[#E5E5E5]/80 font-light leading-relaxed mt-1 text-xs sm:text-sm">
                    {aiResult.recommendation}
                  </p>
                </div>
              </div>

              {/* Suggested items tags */}
              {aiResult.suggestedItems && aiResult.suggestedItems.length > 0 && (
                <div className="space-y-1.5 pt-1">
                  <span className="font-mono text-[#C5A059] uppercase tracking-wider text-[10px]">
                    {isAr ? 'الأصناف المقترحة في الوجبة:' : 'Included Combo Items:'}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {aiResult.suggestedItems.map((item, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 bg-[#0F0F0F] border border-white/15 text-[#E5E5E5] text-xs font-mono"
                      >
                        ✓ {item}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Total & Action */}
              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <div>
                  <span className="text-[10px] font-mono text-[#E5E5E5]/50 uppercase tracking-wider">{isAr ? 'المجموع التقديري:' : 'Estimated Total:'}</span>
                  <div className="font-mono font-bold text-[#C5A059] text-base">
                    ~{aiResult.totalEstimatedAED || 20} AED
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddAllSuggested}
                  className={`px-4 py-2 font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                    addedAll
                      ? 'bg-emerald-950 border border-emerald-500/50 text-emerald-300'
                      : 'bg-[#C5A059] hover:bg-[#d4b472] text-black shadow-md'
                  }`}
                >
                  {addedAll ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{isAr ? 'تمت إضافة الوجبة للسلة!' : 'Combo Added to Cart!'}</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>{isAr ? 'أضف هذه التشكيلة للطلب' : 'Add Combo to Cart'}</span>
                    </>
                  )}
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
