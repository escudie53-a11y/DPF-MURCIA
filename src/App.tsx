/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  MessageCircle, 
  CheckCircle2, 
  AlertTriangle, 
  Wrench, 
  Timer, 
  ShieldCheck, 
  ChevronDown,
  MapPin,
  Phone,
  Star
} from 'lucide-react';
import { motion } from 'motion/react';
import React, { useState } from 'react';

const WHATSAPP_NUMBER = "34600000000"; // Placeholder
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Hola,%20necesito%20información%20para%20limpiar%20mi%20filtro%20de%20partículas%20en%20Murcia.`;

const SectionTitle = ({ children, light = false }: { children: React.ReactNode, light?: boolean }) => (
  <h2 className={`text-3xl md:text-4xl font-black uppercase tracking-tighter mb-8 font-display ${light ? 'text-white' : 'text-slate-900'}`}>
    {children}
  </h2>
);

const CTAButton = ({ className = "", secondary = false }: { className?: string, secondary?: boolean }) => (
  <a 
    href={WHATSAPP_LINK}
    target="_blank"
    rel="noopener noreferrer"
    className={`inline-flex items-center justify-center gap-2 px-8 py-4 text-lg font-bold uppercase tracking-wide transition-all transform hover:scale-105 active:scale-95 rounded-full shadow-xl ${
      secondary 
        ? 'bg-white text-slate-900 hover:bg-slate-100' 
        : 'bg-green-500 text-white hover:bg-green-600'
    } ${className}`}
  >
    <MessageCircle className="w-6 h-6" />
    ¡Limpiar mi DPF ahora!
  </a>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left font-bold text-slate-800 hover:text-blue-600 transition-colors"
      >
        <span className="text-lg">{question}</span>
        <ChevronDown className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <motion.p 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="mt-2 text-slate-600 leading-relaxed"
        >
          {answer}
        </motion.p>
      )}
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      
      {/* Sticky Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 py-3">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-slate-900 text-white p-1.5 rounded-lg">
              <Wrench className="w-6 h-6" />
            </div>
            <span className="font-black text-xl tracking-tighter uppercase italic">DPF Murcia</span>
          </div>
          <a 
            href={WHATSAPP_LINK}
            className="hidden md:flex items-center gap-2 text-green-600 font-bold hover:text-green-700"
          >
            <Phone className="w-4 h-4" />
            600 000 000
          </a>
          <a 
            href={WHATSAPP_LINK}
            className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold uppercase md:hidden"
          >
            WhatsApp
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-50 via-transparent to-transparent opacity-70"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-black uppercase tracking-widest text-blue-600 bg-blue-100 rounded-full">
              Especialistas en Murcia Capital
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-8 font-display">
              ¿Filtro de partículas <span className="text-blue-600 italic">obstruido?</span>
            </h1>
            <p className="max-w-2xl mx-auto text-xl md:text-2xl text-slate-600 font-medium mb-10 leading-tight">
              Recupera la potencia de tu coche hoy mismo. Limpieza profesional con maquinaria de última generación. <span className="text-slate-900 font-bold">Sin chapuzas, garantizado.</span>
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <CTAButton />
              <p className="text-sm font-bold text-slate-400 uppercase tracking-tighter">
                Respuesta en menos de 5 min
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionTitle light>Ignorar el fallo te costará miles de euros</SectionTitle>
              <ul className="space-y-6">
                {[
                  "Pérdida de potencia inmediata (Modo Emergencia)",
                  "Consumo de combustible disparado",
                  "Riesgo de rotura del turbo o motor",
                  "No pasarás la ITV (Nuevas normativas)",
                  "Presupuestos de +2.000€ en concesionarios"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 group">
                    <AlertTriangle className="w-6 h-6 text-red-500 shrink-0 group-hover:scale-110 transition-transform" />
                    <span className="text-lg font-medium text-slate-300">{item}</span>
                  </li>
                ))}
              </ul>
              <CTAButton className="mt-12" secondary />
            </div>
            <div className="relative">
              <div className="aspect-square bg-slate-800 rounded-3xl overflow-hidden border border-slate-700 shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/engine/800/800" 
                  alt="Filtro obstruido" 
                  className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-red-600/90 text-white px-6 py-3 font-black uppercase tracking-tighter text-2xl -rotate-12 shadow-2xl">
                    ¡Peligro de rotura!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <SectionTitle>La solución definitiva en Murcia</SectionTitle>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-16">
            No lo anules (es ilegal). No lo limpies con líquidos baratos. 
            Usamos <strong>tecnología de ultrasonidos y flujo inverso</strong> para dejarlo al 98% de su capacidad original.
          </p>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Timer, title: "En 24 Horas", desc: "Tu coche listo para rodar sin esperas eternas." },
              { icon: ShieldCheck, title: "Garantía 1 Año", desc: "Certificamos el flujo antes y después de la limpieza." },
              { icon: Wrench, title: "Maquinaria Pro", desc: "Única en Murcia capaz de eliminar ceniza real." },
              { icon: CheckCircle2, title: "Ahorro 80%", desc: "Frente a comprar un filtro nuevo original." }
            ].map((benefit, i) => (
              <div key={i} className="p-8 bg-slate-50 rounded-3xl border border-slate-100 hover:border-blue-200 transition-all hover:shadow-xl group">
                <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <benefit.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-black uppercase tracking-tighter mb-3 font-display">{benefit.title}</h3>
                <p className="text-slate-600 font-medium">{benefit.desc}</p>
              </div>
            ))}
          </div>
          <CTAButton className="mt-16" />
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-blue-600 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 -skew-x-12 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 relative">
          <SectionTitle light>Proceso Express: Sin Complicaciones</SectionTitle>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { step: "01", title: "Cita WhatsApp", desc: "Escríbenos y te damos presupuesto cerrado en minutos." },
              { step: "02", title: "Recogida/Entrega", desc: "Trae tu coche o envíanos solo el filtro desmontado." },
              { step: "03", title: "Limpieza y Test", desc: "Limpiamos, comprobamos flujo y te lo entregamos como nuevo." }
            ].map((step, i) => (
              <div key={i} className="relative">
                <span className="text-8xl font-black opacity-20 absolute -top-10 -left-4">{step.step}</span>
                <h3 className="text-2xl font-black uppercase tracking-tighter mb-4 relative z-10 font-display">{step.title}</h3>
                <p className="text-blue-100 text-lg font-medium relative z-10">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <SectionTitle>Lo que dicen en Murcia</SectionTitle>
              <p className="text-lg text-slate-600 font-medium">Más de 500 filtros limpiados este año con éxito total.</p>
            </div>
            <div className="flex items-center gap-2 bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-100">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
              </div>
              <span className="font-black text-slate-900">4.9/5 en Google</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Juan P.", city: "Murcia Centro", text: "En el taller oficial me pedían 1.800€. Aquí por una fracción lo dejaron perfecto. Pasé la ITV a la primera." },
              { name: "María R.", city: "Molina de Segura", text: "Rápido y muy profesionales. Me explicaron todo el proceso y me enseñaron las gráficas de presión." },
              { name: "Carlos T.", city: "Cartagena", text: "Llevé el filtro desmontado y en la misma tarde lo tenían listo. El coche vuelve a tirar como el primer día." }
            ].map((review, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 italic text-slate-700 relative">
                <p className="mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-3 not-italic">
                  <div className="w-10 h-10 bg-slate-200 rounded-full"></div>
                  <div>
                    <p className="font-black text-slate-900 uppercase text-sm">{review.name}</p>
                    <p className="text-xs text-slate-400 font-bold uppercase">{review.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4">
          <SectionTitle>Preguntas Frecuentes</SectionTitle>
          <div className="mt-8">
            <FAQItem 
              question="¿Cuánto tiempo se tarda?" 
              answer="Normalmente el proceso completo de limpieza y secado tarda entre 4 y 6 horas. Si nos traes el coche por la mañana, suele estar listo por la tarde o al día siguiente." 
            />
            <FAQItem 
              question="¿Es mejor limpiar o anular?" 
              answer="Anular el DPF es ilegal, no pasará la ITV y puede causar problemas electrónicos graves. La limpieza profesional es la única opción legal y segura que mantiene el valor de tu vehículo." 
            />
            <FAQItem 
              question="¿Qué garantía ofrecéis?" 
              answer="Ofrecemos 1 año de garantía en la limpieza. Entregamos un informe técnico con los valores de contrapresión antes y después para que veas la eficacia real." 
            />
            <FAQItem 
              question="¿Sirve para cualquier coche?" 
              answer="Sí, limpiamos filtros de turismos, furgonetas, camiones y maquinaria agrícola. Trabajamos con todas las marcas: BMW, Audi, Mercedes, Peugeot, Citroën, etc." 
            />
          </div>
          <div className="mt-16 p-8 bg-blue-50 rounded-3xl border border-blue-100 text-center">
            <h3 className="text-xl font-black uppercase mb-4">¿Aún tienes dudas?</h3>
            <p className="text-slate-600 mb-8">Hablamos por WhatsApp y te asesoramos sin compromiso.</p>
            <CTAButton />
          </div>
        </div>
      </section>

      {/* Footer / Local SEO */}
      <footer className="bg-slate-900 text-white py-20 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 mb-16">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Wrench className="w-6 h-6" />
                <span className="font-black text-2xl tracking-tighter uppercase italic">DPF Murcia</span>
              </div>
              <p className="text-slate-400 font-medium leading-relaxed">
                Expertos en regeneración y limpieza de filtros de partículas en la Región de Murcia. Tecnología industrial al servicio de tu motor.
              </p>
            </div>
            <div>
              <h4 className="font-black uppercase tracking-widest text-sm text-blue-500 mb-6">Ubicación</h4>
              <div className="flex items-start gap-3 text-slate-300">
                <MapPin className="w-5 h-5 shrink-0 text-blue-500" />
                <p>Polígono Industrial Oeste, Murcia<br />Calle Principal, Nave 12<br />30169 Murcia</p>
              </div>
            </div>
            <div>
              <h4 className="font-black uppercase tracking-widest text-sm text-blue-500 mb-6">Horario</h4>
              <p className="text-slate-300">Lunes a Viernes: 08:30 - 19:00<br />Sábados: 09:00 - 13:00</p>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-widest text-slate-500">
            <p>© 2026 DPF Murcia - Todos los derechos reservados</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Aviso Legal</a>
              <a href="#" className="hover:text-white transition-colors">Privacidad</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
          </div>
          
          {/* SEO Keywords Cloud (Hidden or subtle) */}
          <div className="mt-12 text-[10px] text-slate-700 uppercase tracking-tighter text-center">
            Limpieza DPF Murcia • Taller FAP Murcia • Reparar filtro partículas Murcia • Limpiar catalizador Murcia • ITV Murcia humos • Taller especializado diesel Murcia
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Mobile */}
      <a 
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[100] bg-green-500 text-white p-4 rounded-full shadow-2xl md:hidden animate-bounce"
      >
        <MessageCircle className="w-8 h-8" />
      </a>

    </div>
  );
}
