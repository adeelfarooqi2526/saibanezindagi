import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Home, Users, AlertCircle, HeartCrack, 
  Scale, Coffee, Lightbulb, Sparkles, MessageCircle 
} from 'lucide-react';
import { SectionId } from './types';
import { APP_VERSION, COMPARISON_DATA, RETIREMENT_STORIES } from './constants';
import { AIDashboard } from './components/AIDashboard';
import { AbuseChart, HealthChart } from './components/StatCharts';

interface NavButtonProps {
  item: { id: SectionId; label: string; icon: React.ReactNode };
  isActive: boolean;
  onClick: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ item, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all w-full text-right ${
      isActive 
        ? 'bg-softBlue text-white shadow-md font-bold' 
        : 'text-gray-600 hover:bg-gray-100'
    }`}
  >
    {item.icon}
    <span>{item.label}</span>
  </button>
);

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Version Check Simulation
  useEffect(() => {
    console.log(`App Version: ${APP_VERSION}`);
    // In a real app, fetch a version.json from server and compare
  }, []);

  const menuItems: { id: SectionId; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'ہوم', icon: <Home size={20} /> },
    { id: 'importance', label: 'بزرگوں کی اہمیت', icon: <Users size={20} /> },
    { id: 'retirement', label: 'ریٹائرمنٹ کہانیاں', icon: <Coffee size={20} /> },
    { id: 'problems', label: 'مسائل', icon: <AlertCircle size={20} /> },
    { id: 'abuse', label: 'بدسلوکی', icon: <HeartCrack size={20} /> },
    { id: 'comparison', label: 'موازنہ (پاکستان vs مغرب)', icon: <Scale size={20} /> },
    { id: 'clubs', label: 'اولڈ ہوم کلبز', icon: <Users size={20} /> },
    { id: 'solutions', label: 'حل اور تجاویز', icon: <Lightbulb size={20} /> },
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'home':
        return (
          <div className="space-y-12 animate-fadeIn">
            {/* Hero */}
            <section className="bg-gradient-to-br from-deepNavy to-blue-900 text-white rounded-3xl p-8 md:p-16 text-center shadow-xl relative overflow-hidden">
              <div className="relative z-10">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">بزرگ ہمارا سرمایہ ہیں</h1>
                <p className="text-lg md:text-2xl opacity-90 mb-8 max-w-2xl mx-auto leading-loose">
                  سائبانِ زندگی: ایک کوشش، ایک امید۔ آئیے مل کر اپنے بزرگوں کو وہ عزت اور پیار دیں جس کے وہ حقدار ہیں۔
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button onClick={() => setActiveSection('ai-dashboard')} className="bg-softBlue hover:bg-blue-400 text-white px-8 py-3 rounded-full font-bold transition shadow-lg flex items-center justify-center gap-2">
                    <Sparkles size={20} />
                    AI ٹولز آزمائیں
                  </button>
                  <button onClick={() => setActiveSection('importance')} className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-3 rounded-full font-bold transition backdrop-blur-sm">
                    مزید جانیں
                  </button>
                </div>
              </div>
            </section>

            {/* Mission */}
            <section className="text-center px-4">
              <h2 className="text-3xl font-bold text-deepNavy mb-4">ہمارا مشن</h2>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-loose">
                ہمارا مقصد معاشرے میں بزرگوں کے حقوق کے بارے میں شعور اجاگر کرنا، ان کے مسائل کا حل تلاش کرنا اور نوجوان نسل کو ان کی اہمیت کا احساس دلانا ہے۔
              </p>
            </section>

            {/* Services Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: 'شعور و آگاہی', desc: 'بزرگوں کے حقوق کے لیے مہم', icon: '📢' },
                { title: 'نوجوانوں کی رہنمائی', desc: 'والدین کی خدمت کیسے کریں؟', icon: '🤝' },
                { title: 'خاندانی تجاویز', desc: 'گھر کا ماحول خوشگوار بنائیں', icon: '🏡' },
                { title: 'مستقبل کی منصوبہ بندی', desc: 'ریٹائرمنٹ کے بعد کی زندگی', icon: '🌱' },
              ].map((s, i) => (
                <div key={i} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition text-center border-t-4 border-softBlue">
                  <div className="text-4xl mb-4">{s.icon}</div>
                  <h3 className="text-xl font-bold text-deepNavy mb-2">{s.title}</h3>
                  <p className="text-gray-600">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'ai-dashboard':
        return <AIDashboard />;

      case 'retirement':
        return (
          <div className="space-y-8 animate-fadeIn">
            <h2 className="text-3xl font-bold text-deepNavy text-center mb-8">ریٹائرمنٹ: ایک نیا سفر</h2>
            <div className="grid gap-6">
              {RETIREMENT_STORIES.map((story, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border-r-4 border-softBlue flex flex-col md:flex-row gap-6">
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-bold text-deepNavy">{story.name}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${story.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {story.status === 'active' ? 'پرعزم زندگی' : 'جدوجہد'}
                      </span>
                    </div>
                    <p className="text-lg text-gray-700 leading-loose mb-4">"{story.content}"</p>
                  </div>
                  <div className="md:w-64 bg-warmBeige/50 p-4 rounded-xl h-fit">
                    <h4 className="font-bold text-deepNavy mb-2">ماہرانہ مشورہ:</h4>
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      {story.advice.map((adv, i) => <li key={i}>{adv}</li>)}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'importance':
        return (
          <div className="space-y-8 animate-fadeIn">
             <h2 className="text-3xl font-bold text-deepNavy text-center">بزرگوں کی اہمیت</h2>
             <div className="grid md:grid-cols-2 gap-8">
               <div className="bg-white p-8 rounded-2xl shadow-md border-b-4 border-yellow-400">
                 <h3 className="text-2xl font-bold mb-4 text-deepNavy">روحانی پہلو</h3>
                 <p className="text-lg leading-loose text-gray-700">
                   اسلام اور مشرقی روایات میں بزرگوں کا مقام انتہائی بلند ہے۔ والدین کی رضامندی میں اللہ کی رضامندی ہے۔ گھر میں بزرگ کا ہونا رحمت اور برکت کا باعث ہے۔ ان کی دعائیں مصیبتوں کو ٹالتی ہیں۔
                 </p>
               </div>
               <div className="bg-white p-8 rounded-2xl shadow-md border-b-4 border-softBlue">
                 <h3 className="text-2xl font-bold mb-4 text-deepNavy">سماجی پہلو</h3>
                 <p className="text-lg leading-loose text-gray-700">
                   بزرگ ہمارے ماضی اور حال کا پل ہیں۔ ان کا تجربہ اور حکمت خاندان کو جوڑ کر رکھتی ہے۔ وہ نسلِ نو کے لیے ایک سایہ دار درخت کی مانند ہیں جو کڑی دھوپ میں سایہ فراہم کرتا ہے۔
                 </p>
               </div>
             </div>
          </div>
        );

      case 'problems':
      case 'abuse':
        return (
          <div className="space-y-8 animate-fadeIn">
            <h2 className="text-3xl font-bold text-deepNavy text-center">
              {activeSection === 'problems' ? 'بزرگوں کو درپیش مسائل' : 'بدسلوکی اور استحصال'}
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
               <HealthChart />
               <AbuseChart />
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm mt-8">
              <h3 className="text-xl font-bold mb-4">تفصیلات</h3>
              <p className="text-lg leading-loose text-gray-700">
                بزرگوں کو اکثر تنہائی، نظر انداز کیے جانے، اور صحت کے مسائل کا سامنا ہوتا ہے۔ افسوسناک بات یہ ہے کہ بہت سے بزرگ اپنے ہی گھروں میں جذباتی اور کبھی کبھار جسمانی تشدد کا شکار ہوتے ہیں، لیکن معاشرتی دباؤ کی وجہ سے خاموش رہتے ہیں۔
              </p>
            </div>
          </div>
        );

      case 'comparison':
        return (
           <div className="space-y-8 animate-fadeIn">
             <h2 className="text-3xl font-bold text-deepNavy text-center">پاکستان بمقابلہ مغرب</h2>
             <div className="overflow-x-auto">
               <table className="w-full bg-white rounded-xl shadow-md overflow-hidden">
                 <thead className="bg-deepNavy text-white">
                   <tr>
                     <th className="p-4 text-right text-xl">پاکستان (مشرقی روایات)</th>
                     <th className="p-4 text-right text-xl">مغرب (ترقی یافتہ ممالک)</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-100">
                   {COMPARISON_DATA.map((row, i) => (
                     <tr key={i} className="hover:bg-gray-50 transition">
                       <td className="p-4 text-lg leading-relaxed">{row.pk}</td>
                       <td className="p-4 text-lg leading-relaxed">{row.west}</td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>
           </div>
        );

      case 'clubs':
      case 'solutions':
        return (
          <div className="space-y-8 animate-fadeIn">
            <h2 className="text-3xl font-bold text-deepNavy text-center">
              {activeSection === 'clubs' ? 'کمیونٹی سینٹرز اور کلبز' : 'حل اور تجاویز'}
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
                  <div className="w-12 h-12 bg-warmBeige rounded-full flex items-center justify-center mb-4 text-deepNavy font-bold">
                    {i}
                  </div>
                  <h3 className="text-lg font-bold mb-2">
                    {activeSection === 'clubs' ? 'سوشل انٹریکشن' : 'باقاعدہ واک'}
                  </h3>
                  <p className="text-gray-600">
                    {activeSection === 'clubs' 
                      ? 'ہم خیال لوگوں کے ساتھ وقت گزارنے سے ذہنی دباؤ کم ہوتا ہے۔' 
                      : 'روزانہ 30 منٹ کی واک دل کی بیماریوں سے محفوظ رکھتی ہے۔'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return <div>صفحہ زیر تعمیر ہے</div>;
    }
  };

  return (
    <div className="min-h-screen flex bg-warmBeige font-urdu text-deepNavy relative overflow-x-hidden">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-72 bg-white shadow-xl fixed h-full z-20 overflow-y-auto">
        <div className="p-6 border-b border-gray-100 text-center">
          <h1 className="text-2xl font-bold text-softBlue">سائبانِ زندگی</h1>
          <p className="text-sm text-gray-500 mt-1">Version {APP_VERSION}</p>
        </div>
        
        <div className="p-4 space-y-2 flex-1">
          {/* AI Button Highlighted */}
          <button
            onClick={() => setActiveSection('ai-dashboard')}
            className={`w-full bg-gradient-to-r from-deepNavy to-blue-800 text-white p-4 rounded-xl shadow-lg flex items-center justify-between mb-6 group transition-all hover:scale-[1.02] ${activeSection === 'ai-dashboard' ? 'ring-2 ring-offset-2 ring-softBlue' : ''}`}
          >
            <span className="font-bold text-lg flex items-center gap-2">
              <Sparkles className="text-yellow-400 animate-pulse" />
              AI اسمارٹ ٹولز
            </span>
          </button>

          {menuItems.map((item) => (
            <NavButton 
              key={item.id} 
              item={item} 
              isActive={activeSection === item.id}
              onClick={() => setActiveSection(item.id)}
            />
          ))}
        </div>
        
        <div className="p-4 text-center text-xs text-gray-400 border-t">
          &copy; 2024 Saeban-e-Zindagi
        </div>
      </aside>

      {/* Sidebar - Mobile Overlay */}
      <div className={`fixed inset-0 bg-black/50 z-30 lg:hidden transition-opacity ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMobileMenuOpen(false)} />
      
      <aside className={`fixed top-0 right-0 w-3/4 max-w-sm h-full bg-white shadow-2xl z-40 transform transition-transform duration-300 lg:hidden overflow-y-auto ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-4 flex justify-between items-center border-b">
          <h2 className="text-xl font-bold text-softBlue">مینو</h2>
          <button onClick={() => setIsMobileMenuOpen(false)} className="p-2">
            <X size={24} />
          </button>
        </div>
        <div className="p-4 space-y-2">
           <button
            onClick={() => { setActiveSection('ai-dashboard'); setIsMobileMenuOpen(false); }}
            className="w-full bg-deepNavy text-white p-3 rounded-xl mb-4 flex items-center gap-2 font-bold"
          >
            <Sparkles size={18} className="text-yellow-400" /> AI اسمارٹ ٹولز
          </button>
          {menuItems.map((item) => (
            <NavButton 
              key={item.id} 
              item={item} 
              isActive={activeSection === item.id}
              onClick={() => {
                setActiveSection(item.id);
                setIsMobileMenuOpen(false);
              }}
            />
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:mr-72 min-h-screen flex flex-col">
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-md sticky top-0 z-10 shadow-sm px-4 py-3 flex items-center justify-between lg:justify-end">
          <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden p-2 text-deepNavy">
            <Menu size={28} />
          </button>
          
          <div className="lg:hidden text-lg font-bold text-deepNavy">سائبانِ زندگی</div>

          <div className="flex items-center gap-4">
             {/* Quick AI Link for Desktop Header */}
            <button 
              onClick={() => setActiveSection('ai-dashboard')}
              className="hidden lg:flex items-center gap-2 bg-softBlue/10 text-softBlue px-4 py-2 rounded-full font-bold hover:bg-softBlue hover:text-white transition"
            >
              <Sparkles size={18} />
              AI Assistant
            </button>
          </div>
        </header>

        {/* Content Body */}
        <div className="p-4 md:p-8 max-w-6xl mx-auto w-full">
          {renderContent()}
        </div>
      </main>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/923108532520" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-transform hover:scale-110 z-50 flex items-center justify-center"
      >
        <MessageCircle size={32} />
      </a>

    </div>
  );
}