'use client';

import React from 'react';
import Image from 'next/image';
import { ShieldCheck, Award, CheckCircle, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const TrustProfile = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Agent Photo Column */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative lg:w-1/3"
          >
            <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-2xl border-8 border-zinc-50">
              <Image 
                src="/agent.png" 
                alt="Principal Consultant" 
                width={500} 
                height={600} 
                className="object-cover"
              />
            </div>
            
            {/* Floating Experience Badge */}
            <div className="absolute -bottom-6 -right-6 z-20 bg-indigo-600 text-white p-6 rounded-2xl shadow-xl">
              <div className="text-3xl font-bold">10+</div>
              <div className="text-xs uppercase tracking-widest opacity-80">Years of Experience</div>
            </div>

            {/* Decorative background circle */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-100 rounded-full blur-3xl -z-0 opacity-50" />
          </motion.div>

          {/* Content Column */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-2/3"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full mb-6 font-semibold text-sm">
              <Star size={16} fill="currentColor" />
              Top-Rated Consultant
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 mb-8 leading-tight">
              Trusted Guidance for Your <br />
              <span className="text-indigo-600 tracking-tight">Real Estate Journey.</span>
            </h2>
            
            <p className="text-lg text-zinc-600 mb-10 leading-relaxed max-w-2xl">
              With over a decade of deep-rooted experience in the Jabalpur real estate market, I provide more than just listings—I offer data-driven insights and absolute transparency. Every property in our portfolio is personally vetted to ensure it meets our high standards of luxury and legal compliance.
            </p>

            {/* Credibility Markers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              <div className="flex items-start gap-4 p-5 bg-zinc-50 rounded-2xl border border-zinc-100 group hover:border-indigo-200 transition-colors">
                <div className="p-3 bg-white rounded-xl shadow-sm text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900">RERA Registered</h4>
                  <p className="text-sm text-zinc-500 font-mono tracking-tight">Reg No: MPJBP/2023/1024</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-zinc-50 rounded-2xl border border-zinc-100 group hover:border-indigo-200 transition-colors">
                <div className="p-3 bg-white rounded-xl shadow-sm text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900">Certified Valuer</h4>
                  <p className="text-sm text-zinc-500 uppercase tracking-tighter">Authorized Asset Consultant</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-zinc-50 rounded-2xl border border-zinc-100 group hover:border-indigo-200 transition-colors">
                <div className="p-3 bg-white rounded-xl shadow-sm text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <CheckCircle size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900">Legal Verification</h4>
                  <p className="text-sm text-zinc-500">100% Title Search Guaranteed</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 bg-zinc-50 rounded-2xl border border-zinc-100 group hover:border-indigo-200 transition-colors">
                <div className="p-3 bg-white rounded-xl shadow-sm text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <Star size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900">5-Star Track Record</h4>
                  <p className="text-sm text-zinc-500">500+ Closures in Jabalpur</p>
                </div>
              </div>
            </div>

            <button className="px-8 py-4 bg-zinc-900 hover:bg-black text-white font-bold rounded-2xl transition-all duration-300 shadow-xl shadow-zinc-200 active:scale-95">
              Book a Consultation
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TrustProfile;
