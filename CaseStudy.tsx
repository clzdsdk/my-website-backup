import React from 'react';
import { ChevronRight } from 'lucide-react';

const CaseStudy: React.FC = () => {
  return (
    <section className="py-24 bg-brand-gray">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Image Side */}
          <div className="w-full lg:w-1/2">
            <div className="relative group overflow-hidden rounded-2xl shadow-2xl">
              {/* Fallback image close to "Ansteel repair project" context */}
              <img 
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop" 
                alt="鞍钢检修项目现场" 
                className="w-full h-auto transform transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-brand-blue/10 group-hover:bg-transparent transition-colors"></div>
            </div>
          </div>

          {/* Text Side */}
          <div className="w-full lg:w-1/2 space-y-6">
            <div className="flex items-center gap-2">
              <span className="h-px w-10 bg-brand-red"></span>
              <span className="text-brand-red font-bold uppercase tracking-widest text-sm">成功案例</span>
            </div>
            
            <h2 className="text-4xl font-display font-bold text-brand-blue leading-tight">
              鞍钢高炉检修重点工程
            </h2>
            
            <p className="text-gray-600 text-lg leading-relaxed">
              我们为鞍钢集团烟囱及热风炉系统提供了整套高性能耐火砖、浇注料及配套施工指导服务。
            </p>
            
            <div className="bg-white p-6 rounded-lg border-l-4 border-brand-red shadow-sm my-6">
              <p className="text-gray-700 italic">
                "项目按期交付，材料性能在极端高温下表现卓越，显著提升了设备的安全运行周期。"
              </p>
            </div>

            <button className="group inline-flex items-center gap-2 text-brand-red font-bold text-lg hover:text-red-800 transition-colors">
              了解项目详情
              <span className="bg-brand-red text-white rounded-full p-1 group-hover:translate-x-1 transition-transform">
                <ChevronRight size={16} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;