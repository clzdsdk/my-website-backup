import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Video Background Placeholder */}
      <div className="absolute inset-0 z-0">
        {/* 
          Since the user's video URL (http://shx.com:8080/...) is local and inaccessible,
          I am using a high-quality relevant industrial image from Unsplash as a fallback 
          that simulates the "Molten Steel" look. 
        */}
        <img 
          src="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?q=80&w=2070&auto=format&fit=crop" 
          alt="Molten Steel Foundry"
          className="w-full h-full object-cover"
        />
        {/* Overlay gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-3xl">
          <div className="inline-block bg-brand-red px-4 py-1 text-white text-sm font-bold tracking-widest uppercase mb-6 rounded-sm">
            ISO 9001 Certified
          </div>
          
          <h1 className="font-display font-bold text-5xl md:text-7xl text-white leading-tight mb-6 drop-shadow-lg">
            专业<span className="text-brand-red">耐火材料</span>制造商
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 font-light mb-10 max-w-2xl leading-relaxed">
            服务于全球高温工业。为钢铁、水泥、玻璃及石化行业提供卓越的耐火解决方案。
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-brand-red hover:bg-red-700 text-white px-8 py-4 rounded font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2">
              查看产品系列
              <ArrowRight size={20} />
            </button>
            <button className="border-2 border-white hover:bg-white hover:text-brand-blue text-white px-8 py-4 rounded font-bold text-lg transition-all flex items-center justify-center">
              联系我们
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;