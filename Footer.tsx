import React from 'react';
import { Mail, Phone, MapPin, Facebook, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-gray-300 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
               <div className="w-8 h-8 bg-brand-red rounded flex items-center justify-center text-white font-bold font-display">
                S
              </div>
              <span className="font-display font-bold text-2xl text-white">SHX Refractory</span>
            </div>
            <p className="text-sm leading-relaxed mb-6 text-gray-400">
              专注于耐火材料研发与生产30年。致力于为全球高温工业提供最优质的产品与服务，做您值得信赖的合作伙伴。
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-red transition-colors text-white">
                <Linkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-red transition-colors text-white">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-red transition-colors text-white">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">主要产品</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-brand-red transition-colors">高铝砖 & 粘土砖</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">镁碳砖系列</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">不定形耐火浇注料</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">陶瓷纤维保温棉</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">预制件与异形砖</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">快速导航</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-brand-red transition-colors">关于我们</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">生产流程</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">质量控制</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">全球案例</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">新闻资讯</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-wider">联系方式</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="text-brand-red mt-1 shrink-0" size={18} />
                <span>中国·山西省阳泉市<br/>工业开发区88号</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="text-brand-red shrink-0" size={18} />
                <span>+86 353 1234 5678</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="text-brand-red shrink-0" size={18} />
                <span>sales@shxrefractory.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; 2025 SHX Refractory Co., Ltd. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">隐私政策</a>
            <a href="#" className="hover:text-white">服务条款</a>
            <a href="#" className="hover:text-white">网站地图</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;