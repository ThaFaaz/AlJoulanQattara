import React, { useState, useMemo } from 'react';
import { Search, Flame, Sparkles, Plus, Check, Star, Leaf, SlidersHorizontal, Info, X } from 'lucide-react';
import { MenuItem, CategoryId, CartItem } from '../types';
import { MENU_ITEMS, CATEGORIES } from '../data/menuData';

interface MenuSectionProps {
  language: 'en' | 'ar';
  onAddToCart: (cartItem: CartItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  language,
  onAddToCart
}) => {
  const isAr = language === 'ar';
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSpicyOnly, setFilterSpicyOnly] = useState(false);
  const [filterVegOnly, setFilterVegOnly] = useState(false);
  const [filterPopularOnly, setFilterPopularOnly] = useState(false);
  const [filterUnder15AED, setFilterUnder15AED] = useState(false);

  // Customization Modal State
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [selectedBread, setSelectedBread] = useState<string>('');
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [selectedSpiceLevel, setSelectedSpiceLevel] = useState<'Mild' | 'Medium' | 'Extra Spicy' | 'None'>('Medium');
  const [specialNotes, setSpecialNotes] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  // Filtered menu logic
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category match
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      // Search match
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesEn = item.nameEn.toLowerCase().includes(q) || item.descriptionEn.toLowerCase().includes(q);
        const matchesAr = item.nameAr.includes(q) || item.descriptionAr.includes(q);
        if (!matchesEn && !matchesAr) return false;
      }
      // Dietary / Feature filters
      if (filterSpicyOnly && !item.spicy) return false;
      if (filterVegOnly && !item.isVegetarian) return false;
      if (filterPopularOnly && !item.popular) return false;
      if (filterUnder15AED && item.price >= 15) return false;

      return true;
    });
  }, [selectedCategory, searchQuery, filterSpicyOnly, filterVegOnly, filterPopularOnly, filterUnder15AED]);

  // Open modal to customize
  const handleOpenCustomize = (item: MenuItem) => {
    setCustomizingItem(item);
    setSelectedBread(item.breadOptions ? item.breadOptions[0] : '');
    setSelectedOptions([]);
    setSelectedSpiceLevel(item.spicy ? 'Medium' : 'None');
    setSpecialNotes('');
    setQuantity(1);
  };

  // Direct quick add
  const handleQuickAdd = (item: MenuItem, e: React.MouseEvent) => {
    e.stopPropagation();
    const cartItem: CartItem = {
      cartItemId: `${item.id}-${Date.now()}`,
      item,
      quantity: 1,
      selectedBread: item.breadOptions ? item.breadOptions[0] : undefined,
      selectedOptions: [],
      spiceLevel: item.spicy ? 'Medium' : undefined,
      specialNotes: '',
      itemTotal: item.price,
    };
    onAddToCart(cartItem);
    setJustAddedId(item.id);
    setTimeout(() => setJustAddedId(null), 1500);
  };

  // Confirm custom item
  const handleConfirmCustomization = () => {
    if (!customizingItem) return;

    let extraCost = 0;
    if (customizingItem.options) {
      customizingItem.options.forEach((opt) => {
        if (selectedOptions.includes(opt.name)) {
          extraCost += opt.extraPrice;
        }
      });
    }

    const singlePrice = customizingItem.price + extraCost;
    const totalCost = singlePrice * quantity;

    const cartItem: CartItem = {
      cartItemId: `${customizingItem.id}-${Date.now()}`,
      item: customizingItem,
      quantity,
      selectedBread: selectedBread || undefined,
      selectedOptions,
      spiceLevel: selectedSpiceLevel,
      specialNotes,
      itemTotal: totalCost,
    };

    onAddToCart(cartItem);
    setJustAddedId(customizingItem.id);
    setTimeout(() => setJustAddedId(null), 1500);
    setCustomizingItem(null);
  };

  return (
    <section className="py-16 bg-[#0A0A0A] text-[#E5E5E5] border-b border-white/10" id="menu">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#141414] border border-[#C5A059]/30 text-[#C5A059] text-[11px] font-mono uppercase tracking-[0.2em] mb-3">
            <Sparkles className="w-3 h-3 text-[#C5A059]" />
            <span>{isAr ? 'قائمة طعام كافتيريا الجولان' : 'Curated Cafeteria Classics'}</span>
          </div>
          <h2 className="font-serif-luxury font-light text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            {isAr ? 'أشهى السندويشات والمأكولات والعصائر' : 'The Culinary Selection'}
          </h2>
          <p className="text-[#E5E5E5]/60 text-sm sm:text-base mt-3 font-light max-w-xl mx-auto">
            {isAr
              ? 'جميع الوجبات تحضر طازجة عند الطلب باستخدام أجود المكونات والخلطات الخاصة وشاي الكرك الملكي'
              : 'Handcrafted to order with freshly pressed parotta breads, signature house marinades, and artisanal fruit cocktails.'}
          </p>
        </div>

        {/* Search & Category Navigation */}
        <div className="space-y-6 mb-10">
          {/* Search bar & Quick Filters */}
          <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#C5A059]/70" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isAr ? 'ابحث عن مطافي، برجر، كرك، عصائر...' : 'Search Mathafi, Burgers, Karak, Juices...'}
                className="w-full pl-10 pr-8 py-2.5 bg-[#121212] border border-white/15 focus:border-[#C5A059] text-sm text-[#E5E5E5] placeholder-[#E5E5E5]/30 focus:outline-hidden transition-colors"
                id="menu-search-input"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#E5E5E5]/40 hover:text-white text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Quick filter chips */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <button
                onClick={() => setFilterPopularOnly(!filterPopularOnly)}
                className={`px-3.5 py-2 font-medium border text-[11px] uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                  filterPopularOnly
                    ? 'bg-[#C5A059] text-black border-[#C5A059]'
                    : 'bg-[#121212] text-[#E5E5E5]/70 border-white/10 hover:border-[#C5A059]/50'
                }`}
              >
                <Star className="w-3 h-3" />
                <span>{isAr ? 'الأكثر طلباً' : 'Bestsellers'}</span>
              </button>

              <button
                onClick={() => setFilterSpicyOnly(!filterSpicyOnly)}
                className={`px-3.5 py-2 font-medium border text-[11px] uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                  filterSpicyOnly
                    ? 'bg-red-950/80 text-red-300 border-red-500'
                    : 'bg-[#121212] text-[#E5E5E5]/70 border-white/10 hover:border-[#C5A059]/50'
                }`}
              >
                <Flame className="w-3 h-3 text-red-400" />
                <span>{isAr ? 'حار 🌶️' : 'Spicy'}</span>
              </button>

              <button
                onClick={() => setFilterVegOnly(!filterVegOnly)}
                className={`px-3.5 py-2 font-medium border text-[11px] uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                  filterVegOnly
                    ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500'
                    : 'bg-[#121212] text-[#E5E5E5]/70 border-white/10 hover:border-[#C5A059]/50'
                }`}
              >
                <Leaf className="w-3 h-3 text-emerald-400" />
                <span>{isAr ? 'نباتي 🥬' : 'Vegetarian'}</span>
              </button>

              <button
                onClick={() => setFilterUnder15AED(!filterUnder15AED)}
                className={`px-3.5 py-2 font-medium border text-[11px] uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                  filterUnder15AED
                    ? 'bg-[#C5A059] text-black border-[#C5A059]'
                    : 'bg-[#121212] text-[#E5E5E5]/70 border-white/10 hover:border-[#C5A059]/50'
                }`}
              >
                <span>{isAr ? 'أقل من 15 د.إ' : '< 15 AED'}</span>
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-white/5">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id as CategoryId)}
                  className={`px-4 py-2.5 text-xs sm:text-[13px] uppercase tracking-[0.15em] font-medium whitespace-nowrap transition-all flex items-center gap-2 cursor-pointer border ${
                    isActive
                      ? 'bg-[#C5A059] text-black border-[#C5A059] shadow-md'
                      : 'bg-[#121212] text-[#E5E5E5]/60 border-white/10 hover:border-[#C5A059]/40 hover:text-white'
                  }`}
                  id={`cat-btn-${cat.id}`}
                >
                  <span>{isAr ? cat.nameAr : cat.nameEn}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-[#0F0F0F] border border-white/10">
            <Info className="w-10 h-10 text-[#C5A059] mx-auto mb-3 opacity-60" />
            <h3 className="text-base font-serif-luxury text-white">
              {isAr ? 'لم يتم العثور على أطباق مطابقة' : 'No menu items match your criteria'}
            </h3>
            <p className="text-[#E5E5E5]/50 text-sm mt-1">
              {isAr ? 'يرجى تجربة كلمات بحث أخرى أو إزالة الفلاتر' : 'Try clearing your search query or reset the filters'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setFilterSpicyOnly(false);
                setFilterVegOnly(false);
                setFilterPopularOnly(false);
                setFilterUnder15AED(false);
              }}
              className="mt-5 px-5 py-2.5 text-xs uppercase tracking-wider font-semibold bg-[#C5A059] text-black cursor-pointer"
            >
              {isAr ? 'إعادة ضبط القائمة' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const isJustAdded = justAddedId === item.id;
              return (
                <div
                  key={item.id}
                  onClick={() => handleOpenCustomize(item)}
                  className="group bg-[#0F0F0F] border border-white/10 hover:border-[#C5A059]/50 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
                  id={`menu-card-${item.id}`}
                >
                  <div>
                    {/* Item Image with Badges */}
                    <div className="relative aspect-16/10 bg-[#141414] overflow-hidden">
                      <img
                        src={item.image || MENU_ITEMS[0].image}
                        alt={item.nameEn}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-85 group-hover:opacity-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/30 to-transparent" />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        {item.popular && (
                          <span className="px-2 py-0.5 bg-[#C5A059] text-black font-bold text-[10px] uppercase tracking-wider">
                            Popular
                          </span>
                        )}
                        {item.spicy && (
                          <span className="px-2 py-0.5 bg-red-950/90 text-red-300 border border-red-500/40 font-bold text-[10px] uppercase tracking-wider flex items-center gap-0.5">
                            <Flame className="w-2.5 h-2.5" /> Spicy
                          </span>
                        )}
                        {item.isVegetarian && (
                          <span className="px-2 py-0.5 bg-emerald-950/90 text-emerald-300 border border-emerald-500/40 font-bold text-[10px] uppercase tracking-wider flex items-center gap-0.5">
                            <Leaf className="w-2.5 h-2.5" /> Veg
                          </span>
                        )}
                      </div>

                      {/* Calorie tag */}
                      {item.calories && (
                        <div className="absolute bottom-2.5 left-3 text-[10px] font-mono uppercase tracking-widest text-[#E5E5E5]/60">
                          {item.calories} kcal
                        </div>
                      )}

                      {/* Price Pill */}
                      <div className="absolute bottom-2.5 right-3 px-3 py-1 bg-[#0A0A0A]/90 border border-[#C5A059]/40 text-[#C5A059] font-mono text-xs font-semibold tracking-wider">
                        {item.price.toFixed(1)} AED
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-serif-luxury text-base text-white group-hover:text-[#C5A059] transition-colors">
                            {isAr ? item.nameAr : item.nameEn}
                          </h3>
                          <p className="text-[11px] text-[#E5E5E5]/40 font-arabic tracking-wider">
                            {isAr ? item.nameEn : item.nameAr}
                          </p>
                        </div>
                      </div>

                      <p className="text-xs text-[#E5E5E5]/60 line-clamp-2 leading-relaxed font-light">
                        {isAr ? item.descriptionAr : item.descriptionEn}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="p-5 pt-0 flex items-center justify-between gap-3 border-t border-white/5 mt-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenCustomize(item);
                      }}
                      className="text-[11px] uppercase tracking-wider font-medium text-[#E5E5E5]/50 hover:text-[#C5A059] flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <SlidersHorizontal className="w-3 h-3 text-[#C5A059]" />
                      <span>{isAr ? 'خيارات' : 'Options'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => handleQuickAdd(item, e)}
                      className={`h-8 px-4 font-semibold text-[11px] uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer ${
                        isJustAdded
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#C5A059] hover:bg-[#d4b472] text-black shadow-xs'
                      }`}
                      id={`add-btn-${item.id}`}
                    >
                      {isJustAdded ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>{isAr ? 'تمت الإضافة' : 'Added'}</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3 h-3" />
                          <span>{isAr ? 'أضف للطلب' : 'Add'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Item Customization Modal */}
      {customizingItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0F0F0F] border border-white/20 max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl">
            
            {/* Modal Header */}
            <div className="relative aspect-16/9 bg-[#121212]">
              <img
                src={customizingItem.image || MENU_ITEMS[0].image}
                alt={customizingItem.nameEn}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-80"
              />
              <button
                onClick={() => setCustomizingItem(null)}
                className="absolute top-3 right-3 w-8 h-8 bg-black/80 text-white hover:text-[#C5A059] flex items-center justify-center cursor-pointer border border-white/10"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <h3 className="font-serif-luxury text-xl">
                  {isAr ? customizingItem.nameAr : customizingItem.nameEn}
                </h3>
                <div className="text-[#C5A059] font-mono text-sm">
                  Base: {customizingItem.price.toFixed(1)} AED
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5">
              <p className="text-xs sm:text-sm text-[#E5E5E5]/70 font-light">
                {isAr ? customizingItem.descriptionAr : customizingItem.descriptionEn}
              </p>

              {/* Bread Selection */}
              {customizingItem.breadOptions && customizingItem.breadOptions.length > 0 && (
                <div className="space-y-2">
                  <label className="block text-[11px] font-mono uppercase tracking-[0.2em] text-[#C5A059]">
                    {isAr ? 'اختر نوع الخبز (مجاني):' : 'Select Bread Style (Included):'}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {customizingItem.breadOptions.map((bread) => (
                      <button
                        key={bread}
                        type="button"
                        onClick={() => setSelectedBread(bread)}
                        className={`px-3 py-2 text-xs uppercase tracking-wider font-medium border transition-colors text-left flex items-center justify-between cursor-pointer ${
                          selectedBread === bread
                            ? 'border-[#C5A059] bg-[#C5A059]/15 text-[#C5A059]'
                            : 'border-white/10 hover:border-white/25 text-[#E5E5E5]/70 bg-[#141414]'
                        }`}
                      >
                        <span>{bread}</span>
                        {selectedBread === bread && <Check className="w-3.5 h-3.5 text-[#C5A059]" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Spice Level */}
              <div className="space-y-2">
                <label className="block text-[11px] font-mono uppercase tracking-[0.2em] text-[#C5A059]">
                  {isAr ? 'مستوى الحرارة والشطة:' : 'Spice Level:'}
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {(['None', 'Mild', 'Medium', 'Extra Spicy'] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setSelectedSpiceLevel(lvl)}
                      className={`px-2 py-1.5 text-xs uppercase tracking-wider font-medium border text-center transition-colors cursor-pointer ${
                        selectedSpiceLevel === lvl
                          ? 'border-red-500 bg-red-950/60 text-red-300'
                          : 'border-white/10 text-[#E5E5E5]/60 hover:bg-[#141414]'
                      }`}
                    >
                      {lvl === 'Extra Spicy' ? '🌶️ Extra' : lvl}
                    </button>
                  ))}
                </div>
              </div>

              {/* Add-ons / Extras */}
              {customizingItem.options && customizingItem.options.length > 0 && (
                <div className="space-y-2">
                  <label className="block text-[11px] font-mono uppercase tracking-[0.2em] text-[#C5A059]">
                    {isAr ? 'إضافات مميزة (اختياري):' : 'Signature Add-ons:'}
                  </label>
                  <div className="space-y-2">
                    {customizingItem.options.map((opt) => {
                      const isChecked = selectedOptions.includes(opt.name);
                      return (
                        <label
                          key={opt.name}
                          className={`flex items-center justify-between p-3 border text-xs font-medium cursor-pointer transition-colors ${
                            isChecked
                              ? 'border-[#C5A059] bg-[#C5A059]/10 text-[#C5A059]'
                              : 'border-white/10 hover:border-white/20 text-[#E5E5E5]/70 bg-[#141414]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => {
                                if (isChecked) {
                                  setSelectedOptions(selectedOptions.filter((o) => o !== opt.name));
                                } else {
                                  setSelectedOptions([...selectedOptions, opt.name]);
                                }
                              }}
                              className="accent-[#C5A059] h-4 w-4"
                            />
                            <span>{opt.name}</span>
                          </div>
                          <span className="text-[#C5A059] font-mono font-bold">+{opt.extraPrice} AED</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Special Instructions */}
              <div className="space-y-2">
                <label className="block text-[11px] font-mono uppercase tracking-[0.2em] text-[#E5E5E5]/70">
                  {isAr ? 'ملاحظات خاصة للمطبخ:' : 'Special Kitchen Instructions:'}
                </label>
                <input
                  type="text"
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  placeholder={isAr ? 'مثال: بدون مايونيز، تحميص إضافي...' : 'e.g. Extra toasted, sauce on the side, no onions...'}
                  className="w-full px-3.5 py-2.5 bg-[#141414] border border-white/15 text-xs text-[#E5E5E5] placeholder-[#E5E5E5]/30 focus:border-[#C5A059] focus:outline-hidden"
                />
              </div>

              {/* Quantity and Total Action */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                {/* Quantity counter */}
                <div className="flex items-center border border-white/20 bg-[#141414]">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-[#E5E5E5] hover:text-[#C5A059] font-mono cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 text-xs font-mono font-bold text-white">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-[#E5E5E5] hover:text-[#C5A059] font-mono cursor-pointer"
                  >
                    +
                  </button>
                </div>

                {/* Add button */}
                <button
                  type="button"
                  onClick={handleConfirmCustomization}
                  className="flex-1 py-3 px-4 bg-[#C5A059] hover:bg-[#d4b472] text-black font-semibold text-xs sm:text-sm uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                  id="confirm-custom-add-btn"
                >
                  <Plus className="w-4 h-4" />
                  <span>
                    {isAr ? 'إضافة إلى الطلب' : 'Add to Order'} •{' '}
                    {(
                      (customizingItem.price +
                        (customizingItem.options?.reduce(
                          (acc, opt) => (selectedOptions.includes(opt.name) ? acc + opt.extraPrice : acc),
                          0
                        ) || 0)) *
                      quantity
                    ).toFixed(1)}{' '}
                    AED
                  </span>
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  );
};
