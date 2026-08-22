import React, { useState } from 'react';
import { Star, MessageSquare, Plus, Check, ThumbsUp } from 'lucide-react';
import { REVIEWS } from '../data/branchesData';

interface ReviewsSectionProps {
  language: 'en' | 'ar';
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ language }) => {
  const isAr = language === 'ar';
  const [reviewsList, setReviewsList] = useState(REVIEWS);
  const [showAddReview, setShowAddReview] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [newTag, setNewTag] = useState('Mathafi Special');
  const [submitted, setSubmitted] = useState(false);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const newRev = {
      id: `rev-${Date.now()}`,
      author: newAuthor || 'Al Ain Local',
      authorAr: newAuthor || 'زبون من العين',
      rating: newRating,
      date: 'Just now',
      commentEn: newComment,
      commentAr: newComment,
      tag: newTag,
    };

    setReviewsList([newRev, ...reviewsList]);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowAddReview(false);
      setNewComment('');
      setNewAuthor('');
    }, 1500);
  };

  return (
    <section className="py-20 bg-[#0A0A0A] border-b border-white/10 text-[#E5E5E5]" id="reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#141414] border border-[#C5A059]/40 text-[#C5A059] text-[11px] font-mono uppercase tracking-[0.2em] mb-3">
              <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
              <span>{isAr ? 'تقييمات مجتمع العين' : 'Community & Local Reviews'}</span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl text-white tracking-tight">
              {isAr ? 'ماذا يقول زبائن كافتيريا الجولان؟' : 'Loved by Al Ain Night Owls & Foodies'}
            </h2>
            <p className="text-[#E5E5E5]/60 text-sm sm:text-base mt-2 max-w-xl font-light">
              {isAr
                ? 'تقييم 4.4 نجوم من أكثر من 1,000 عميل على تطبيقات التوصيل وزوار الفرع'
                : 'Rated 4.4 stars across 1,000+ happy customers on food delivery apps and daily car pickups.'}
            </p>
          </div>

          <button
            onClick={() => setShowAddReview(!showAddReview)}
            className="px-5 py-3 bg-[#C5A059] hover:bg-[#d4b472] text-black font-semibold text-xs uppercase tracking-wider flex items-center gap-2 transition-colors self-start md:self-auto cursor-pointer shadow-lg"
            id="write-review-btn"
          >
            <Plus className="w-4 h-4 text-black" />
            <span>{isAr ? 'أضف تقييمك ورأيك' : 'Share Your Experience'}</span>
          </button>
        </div>

        {/* Add Review Dropdown Form */}
        {showAddReview && (
          <div className="mb-10 p-6 sm:p-8 bg-[#0F0F0F] border border-[#C5A059]/40 shadow-2xl animate-fade-in max-w-2xl mx-auto">
            {submitted ? (
              <div className="text-center py-6 space-y-3">
                <Check className="w-8 h-8 text-[#C5A059] mx-auto" />
                <h4 className="font-serif-luxury text-lg text-white">
                  {isAr ? 'شكراً لمشاركتك رأيك الطيب!' : 'Thank you for your review!'}
                </h4>
              </div>
            ) : (
              <form onSubmit={handleAddReview} className="space-y-5">
                <h4 className="font-serif-luxury text-lg text-white flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#C5A059]" />
                  <span>{isAr ? 'اكتب تقييمك لكافتيريا الجولان:' : 'Leave a review for Al Joulan Cafeteria:'}</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#C5A059] mb-1.5">
                      {isAr ? 'الاسم:' : 'Your Name:'}
                    </label>
                    <input
                      type="text"
                      value={newAuthor}
                      onChange={(e) => setNewAuthor(e.target.value)}
                      placeholder="e.g. Ahmed / فاطمة"
                      className="w-full px-3.5 py-2.5 border border-white/15 text-xs bg-[#141414] text-[#E5E5E5] focus:border-[#C5A059] focus:outline-hidden"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#C5A059] mb-1.5">
                      {isAr ? 'الطبق المفضل:' : 'Favorite Dish / Topic:'}
                    </label>
                    <select
                      value={newTag}
                      onChange={(e) => setNewTag(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-white/15 text-xs bg-[#141414] text-[#E5E5E5] focus:border-[#C5A059] focus:outline-hidden"
                    >
                      <option value="Mathafi Special">Mathafi Special Wrap</option>
                      <option value="Zinker Turkish">Zinker Turkish</option>
                      <option value="Abood Juice">Abood Cocktail Juice</option>
                      <option value="Saffron Karak">Saffron Karak Tea</option>
                      <option value="Car Service">Car Window Service</option>
                      <option value="Mega Club">Mega Club Sandwich</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#C5A059] mb-1.5">
                    {isAr ? 'التقييم:' : 'Rating:'}
                  </label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewRating(star)}
                        className="p-1 cursor-pointer"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= newRating ? 'fill-[#C5A059] text-[#C5A059]' : 'text-white/20'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-[0.2em] text-[#C5A059] mb-1.5">
                    {isAr ? 'تعليقك:' : 'Your Feedback:'}
                  </label>
                  <textarea
                    rows={3}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder={isAr ? 'أخبرنا عن طعم الوجبة وسرعة الخدمة...' : 'How was the food, temperature, and car service?'}
                    className="w-full px-3.5 py-2.5 border border-white/15 text-xs bg-[#141414] text-[#E5E5E5] focus:border-[#C5A059] focus:outline-hidden"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddReview(false)}
                    className="px-4 py-2.5 text-xs font-mono uppercase tracking-wider text-[#E5E5E5]/60 hover:text-white"
                  >
                    {isAr ? 'إلغاء' : 'Cancel'}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#C5A059] hover:bg-[#d4b472] text-black font-semibold text-xs uppercase tracking-wider shadow-md"
                  >
                    {isAr ? 'نشر التقييم' : 'Post Review'}
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviewsList.map((rev) => (
            <div
              key={rev.id}
              className="bg-[#0F0F0F] hover:bg-[#141414] p-6 border border-white/10 hover:border-[#C5A059]/40 transition-all duration-300 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                {/* Rating & Tag */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-[#C5A059]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < Math.floor(rev.rating) ? 'fill-[#C5A059]' : 'text-white/20'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="px-2 py-0.5 bg-[#141414] border border-white/10 text-[10px] font-mono text-[#C5A059]">
                    {rev.tag}
                  </span>
                </div>

                {/* Comment Text */}
                <p className="text-xs text-[#E5E5E5]/80 leading-relaxed italic font-light">
                  "{isAr ? rev.commentAr : rev.commentEn}"
                </p>
              </div>

              {/* Author & Date */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-[#E5E5E5]/50">
                <span className="text-white font-medium">
                  {isAr ? rev.authorAr : rev.author}
                </span>
                <span>{rev.date}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
