import React, { useState } from 'react';
import { SCHOOL_FACILITIES } from '../constants';
import { Facility } from '../types';
import { Building2, Sparkles, CheckCircle2, Users, MapPin, Maximize2, X } from 'lucide-react';

export const FacilitiesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('全部');
  const [activeFacility, setActiveFacility] = useState<Facility | null>(null);

  const categories = ['全部', ...Array.from(new Set(SCHOOL_FACILITIES.map(f => f.category)))];

  const filteredFacilities = selectedCategory === '全部'
    ? SCHOOL_FACILITIES
    : SCHOOL_FACILITIES.filter(f => f.category === selectedCategory);

  return (
    <section id="facilities" className="py-20 bg-stone-50">
      <div className="container mx-auto px-4 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-jitsin-red/10 text-jitsin-red text-xs font-bold tracking-wider uppercase mb-3">
            <Building2 className="w-4 h-4 text-amber-500" />
            <span>State-of-the-Art Facilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-serif text-stone-900 tracking-tight">
            现代校园设备与学习环境
          </h2>
          <p className="text-stone-600 text-sm sm:text-base mt-3 leading-relaxed">
            向学生、家长及社会大众全面公开我校硬件设施。日新独中持续投入数智化建设，
            以安全温馨、设施齐备的校园，为每一位学子的多元潜能保驾护航。
          </p>

          {/* Category Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-jitsin-deepred text-white shadow-md'
                    : 'bg-white text-stone-700 hover:bg-stone-200/80 border border-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFacilities.map((fac) => (
            <div
              key={fac.id}
              onClick={() => setActiveFacility(fac)}
              className="bg-white rounded-3xl overflow-hidden border border-stone-200/80 shadow-sm hover:shadow-xl hover:border-amber-400 transition-all duration-300 flex flex-col group cursor-pointer"
            >
              {/* Image Banner */}
              <div className="relative aspect-[16/11] overflow-hidden bg-stone-100">
                <img
                  src={fac.image}
                  alt={fac.nameZh}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent opacity-80" />
                
                <span className="absolute top-4 left-4 bg-stone-900/85 backdrop-blur text-amber-300 text-xs font-semibold px-3 py-1 rounded-full border border-amber-300/30">
                  {fac.category}
                </span>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <h3 className="text-xl font-bold font-serif leading-tight text-white group-hover:text-amber-200 transition-colors">
                    {fac.nameZh}
                  </h3>
                  <p className="text-xs text-stone-300 font-sans tracking-wide mt-0.5 truncate">
                    {fac.nameEn}
                  </p>
                </div>

                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between text-xs text-stone-500 mb-3">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-jitsin-red" />
                      {fac.location}
                    </span>
                    {fac.capacity && (
                      <span className="flex items-center gap-1 bg-stone-100 px-2 py-0.5 rounded text-[11px] font-medium text-stone-600">
                        <Users className="w-3 h-3 text-stone-500" />
                        {fac.capacity}
                      </span>
                    )}
                  </div>

                  <p className="text-stone-600 text-xs sm:text-sm line-clamp-3 leading-relaxed mb-4">
                    {fac.description}
                  </p>
                </div>

                {/* Features Pills */}
                <div className="pt-3 border-t border-stone-100">
                  <p className="text-[11px] font-bold text-stone-400 uppercase tracking-wider mb-2">
                    设备亮点
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {fac.features.slice(0, 3).map((feat, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 text-[11px] bg-amber-50 text-amber-900 border border-amber-200/60 px-2.5 py-1 rounded-md"
                      >
                        <CheckCircle2 className="w-3 h-3 text-amber-600" />
                        {feat}
                      </span>
                    ))}
                    {fac.features.length > 3 && (
                      <span className="text-[10px] text-stone-400 self-center">
                        +{fac.features.length - 3}更多
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Facility Detail Modal */}
        {activeFacility && (
          <div className="fixed inset-0 z-50 bg-stone-950/75 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-in zoom-in-95 duration-200 border border-stone-200">
              <div className="relative aspect-video w-full overflow-hidden bg-stone-900">
                <img
                  src={activeFacility.image}
                  alt={activeFacility.nameZh}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setActiveFacility(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="inline-block bg-amber-400 text-stone-950 text-xs font-bold px-3 py-1 rounded-full mb-1">
                    {activeFacility.category}
                  </span>
                  <h3 className="text-2xl font-bold font-serif text-white">
                    {activeFacility.nameZh}
                  </h3>
                  <p className="text-xs text-amber-200">{activeFacility.nameEn}</p>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <div className="grid grid-cols-2 gap-3 mb-6 bg-stone-50 p-3 rounded-2xl border border-stone-100 text-xs text-stone-600">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-jitsin-red" />
                    <span>位置: {activeFacility.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-amber-600" />
                    <span>容量: {activeFacility.capacity || '按需求配置'}</span>
                  </div>
                </div>

                <h4 className="text-sm font-bold text-stone-900 mb-2">空间与设备概述</h4>
                <p className="text-stone-700 text-sm leading-relaxed mb-6">
                  {activeFacility.description}
                </p>

                <h4 className="text-sm font-bold text-stone-900 mb-3">专属技术与配置清单</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
                  {activeFacility.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-amber-50/60 border border-amber-200/80 text-xs text-stone-800">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-5 border-t border-stone-200">
                  <span className="text-xs text-stone-400">大山脚日新独立中学 校园资产管理处</span>
                  <button
                    onClick={() => setActiveFacility(null)}
                    className="px-5 py-2.5 rounded-xl bg-jitsin-red text-white text-xs font-semibold hover:bg-jitsin-deepred transition-colors"
                  >
                    完成浏览
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
