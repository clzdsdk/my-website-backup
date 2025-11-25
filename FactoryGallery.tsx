import React from 'react';

const images = [
  {
    url: "https://images.unsplash.com/photo-1565456388484-93c66289b7b9?q=80&w=2070&auto=format&fit=crop",
    caption: "自动化压砖车间"
  },
  {
    url: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070&auto=format&fit=crop",
    caption: "高温隧道窑"
  },
  {
    url: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=2069&auto=format&fit=crop",
    caption: "成品仓储中心"
  }
];

const FactoryGallery: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-brand-blue font-display font-bold text-4xl mb-2">
              工厂实景展示
            </h2>
            <p className="text-gray-500">先进的生产设备与严格的质检体系</p>
          </div>
          <a href="#gallery" className="hidden md:block text-brand-red font-semibold hover:underline">
            查看更多图片 &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {images.map((img, index) => (
            <div key={index} className="group relative h-80 overflow-hidden rounded-xl shadow-md cursor-pointer">
              <img 
                src={img.url} 
                alt={img.caption}
                className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <h3 className="text-white text-xl font-bold translate-y-2 group-hover:translate-y-0 transition-transform">
                  {img.caption}
                </h3>
                <div className="h-1 w-0 bg-brand-red mt-2 group-hover:w-12 transition-all duration-300"></div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <button className="text-brand-red font-bold">查看更多图片 &rarr;</button>
        </div>
      </div>
    </section>
  );
};

export default FactoryGallery;