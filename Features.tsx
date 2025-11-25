import React from 'react';
import { Settings, ShoppingCart, Globe, TrendingDown } from 'lucide-react';

const features = [
  {
    icon: <Settings size={40} />,
    title: "定制服务",
    desc: "根据您的窑炉工况，提供一对一的耐材理化指标定制与方案设计。",
  },
  {
    icon: <ShoppingCart size={40} />,
    title: "灵活订单",
    desc: "支持小批量试单与紧急补货，满足您多样化的采购需求。",
  },
  {
    icon: <Globe size={40} />,
    title: "全球可达",
    desc: "成熟的国际物流网络，确保货物安全、准时送达全球任何港口。",
  },
  {
    icon: <TrendingDown size={40} />,
    title: "成本优化",
    desc: "源头工厂直供，去除中间环节，为您提供最具竞争力的价格。",
  },
];

const Features: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-brand-blue font-display font-bold text-4xl mb-4">
            为什么选择我们?
          </h2>
          <div className="w-24 h-1 bg-brand-red mx-auto rounded"></div>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            三十年行业经验，致力于为客户提供稳定、高效的耐火材料解决方案
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-8 bg-brand-gray rounded-xl border border-transparent hover:border-brand-blue/20 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-brand-blue mb-6 group-hover:bg-brand-blue group-hover:text-white transition-colors shadow-sm mx-auto md:mx-0">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-brand-blue mb-3 text-center md:text-left">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-center md:text-left text-sm">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;