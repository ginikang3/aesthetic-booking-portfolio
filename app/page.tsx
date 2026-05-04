"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CalendarDays, CheckCircle2, MessageCircle, ChevronRight, ChevronLeft, Sparkles, FileText } from "lucide-react";
import { 
  format, startOfMonth, endOfMonth, 
  startOfWeek, endOfWeek, isSameMonth, isSameDay, 
  eachDayOfInterval, addDays, isBefore, isAfter, startOfToday, addMonths
} from "date-fns";
import { es } from "date-fns/locale";
import { cn } from "@/lib/utils";

import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';

const SERVICES = [
  { 
    id: 'facial', 
    name: "Limpieza Facial Profunda", 
    price: 75, 
    features: [
      "Análisis de tipo de piel profesional",
      "Vapor de ozono 및 extracción",
      "Peeling ultrasónico avanzado",
      "Mascarilla hidratante de alta gama",
      "Masaje facial relajante",
      "Protección solar 및 serum final"
    ],
    image: "/service-facial.webp"
  },
  { 
    id: 'nail', 
    name: "Nails Art & Care Pro", 
    price: 60, 
    features: [
      "Manicura Rusa: Limpieza profunda",
      "Diseño personalizado 및 Nail Art",
      "Gel de alta gama (Larga duración)",
      "Fortalecimiento con queratina",
      "Masaje hidratante de manos",
      "Garantía de calidad por 7 días"
    ],
    image: "/service-nail.webp"
  },
  { 
    id: 'body', 
    name: "Masaje Relajante Zen", 
    price: 90, 
    features: [
      "60 minutos de relajación total",
      "Aromaterapia con aceites orgánicos",
      "Piedras volcánicas calientes",
      "Música ambiental personalizada",
      "Bebida detox de bienvenida",
      "Uso de toallas de algodón egipcio"
    ],
    image: "/service-massage.webp"
  },
];

export default function AestheticBookingPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [selectedService, setSelectedService] = useState(SERVICES[0]);
  
  const today = startOfToday();
  const maxDate = addDays(today, 90);
  const [currentMonth, setCurrentMonth] = useState(today); 
  const [selectedDate, setSelectedDate] = useState(today); 
  
  const [userName, setUserName] = useState("");
  const [phone, setPhone] = useState<string | undefined>();
  const [notes, setNotes] = useState("");

  const isFormValid = userName.trim().length > 0 && phone && phone.length > 5;

  const { calendarDays, monthStart } = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);
    return {
      calendarDays: eachDayOfInterval({ start: startDate, end: endDate }),
      monthStart
    };
  }, [currentMonth]);

  const handlePrevMonth = () => {
    const prevMonth = addMonths(currentMonth, -1);
    if (!isBefore(endOfMonth(prevMonth), today)) setCurrentMonth(prevMonth);
  };

  const handleNextMonth = () => {
    const nextMonth = addMonths(currentMonth, 1);
    if (!isAfter(startOfMonth(nextMonth), maxDate)) setCurrentMonth(nextMonth);
  };

  return (
    <main className="min-h-screen bg-[#FDFCFB] text-[#2D2D2D] font-sans overflow-x-hidden">
      {/* --- HERO SECTION --- */}
      <section className="relative h-[75vh] flex flex-col items-center justify-center text-center px-6">
        <div className="z-10 mt-[-50px]">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-6xl md:text-8xl font-black mb-4 tracking-tighter text-white drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)] uppercase leading-none">
            TU BELLEZA <br /> <span className="text-[#D4AF37]">NATURAL</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-white text-lg md:text-xl font-bold mb-8 drop-shadow-lg italic opacity-90">
            Experiencia estética exclusiva en MEXICO
          </motion.p>
        </div>
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/hero-bg.webp')" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#FDFCFB]" />
      </section>

      {/* --- SERVICE LIST SECTION --- */}
      <section className="max-w-6xl mx-auto -mt-24 relative z-20 pb-32 px-6">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-black flex items-center gap-2 text-[#2D2D2D]">
            <Sparkles className="text-[#D4AF37] animate-pulse" /> Nuestros Servicios
          </h2>
        </div>

        <div className="flex flex-col md:grid md:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <motion.div 
              key={service.id}
              whileHover={{ y: -10 }}
              className={cn(
                "flex md:flex-col bg-white rounded-[2.5rem] md:rounded-[3rem] shadow-2xl cursor-default border-[3px] transition-all relative overflow-hidden h-44 md:h-full",
                selectedService.id === service.id ? "border-[#D4AF37]" : "border-transparent opacity-95 hover:opacity-100"
              )}
              onClick={() => setSelectedService(service)}
            >
              <div className="w-36 md:w-full h-full md:h-52 shrink-0 relative">
                <img src={service.image} alt={service.name} className="w-full h-full object-cover" />
              </div>

              <div className="p-4 md:p-8 flex flex-col flex-grow justify-between overflow-hidden">
                <div>
                  <h3 className="text-lg md:text-2xl font-black mb-2 md:mb-6 leading-tight truncate md:whitespace-normal">{service.name}</h3>
                  <div className="hidden md:flex flex-col gap-3 mb-8">
                    {service.features.slice(0, 4).map((feature, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <CheckCircle2 size={14} className="text-[#D4AF37] shrink-0 mt-0.5" />
                        <span className="text-gray-500 text-xs font-bold leading-tight">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-end">
                  <div className="flex flex-col">
                    <span className="text-[8px] md:text-[10px] font-black text-gray-400 uppercase tracking-widest">Desde</span>
                    <span className="text-xl md:text-3xl font-black text-[#D4AF37]">${service.price} <small className="text-[10px] md:text-xs text-gray-400">USD</small></span>
                  </div>
                  <button 
                    onClick={(e) => { 
                      e.stopPropagation(); 
                      setSelectedService(service); 
                      setIsBookingOpen(true); 
                    }}
                    className="bg-[#2D2D2D] text-white w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg hover:bg-[#D4AF37] transition-colors"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- WHATSAPP FLOATING BUTTON --- */}
      <a href="https://wa.me/5219842087933" target="_blank" className="fixed bottom-10 right-10 z-[60] bg-[#25D366] text-white p-5 rounded-full shadow-[0_15px_30px_rgba(37,211,102,0.4)] flex items-center gap-2 hover:scale-110 transition-transform font-black text-sm uppercase tracking-tighter">
        <MessageCircle fill="white" />
        <span className="hidden md:inline">¿Alguna duda?</span>
      </a>

      {/* --- EXPANDED BOOKING MODAL --- */}
      <AnimatePresence>
        {isBookingOpen && (
          <motion.div 
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-white flex flex-col overflow-y-auto"
          >
            <div className="flex items-center justify-between p-6 bg-white/80 backdrop-blur-md border-b sticky top-0 z-20">
              <span className="font-black text-[#2D2D2D] tracking-tighter uppercase text-sm">
                Detalles del Tratamiento
              </span>
              <button onClick={() => { setIsBookingOpen(false); setIsFinished(false); }} className="p-3 bg-gray-50 rounded-full hover:bg-gray-100 transition-colors"><X size={24} /></button>
            </div>

            <div className="flex flex-col pb-24">
              {!isFinished ? (
                <>
                  <div className="relative w-full h-[40vh] md:h-[50vh]">
                    <img src={selectedService.image} className="w-full h-full object-cover" alt={selectedService.name} />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6">
                      <h2 className="text-4xl font-black text-[#2D2D2D] uppercase tracking-tighter drop-shadow-sm">{selectedService.name}</h2>
                      <p className="text-[#D4AF37] font-black text-xl">${selectedService.price} USD</p>
                    </div>
                  </div>

                  <div className="px-6 space-y-10 -mt-4 relative z-10">
                    <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-[#D4AF37]/10">
                      <h3 className="flex items-center gap-2 font-black text-[#2D2D2D] uppercase tracking-widest text-xs mb-6">
                        <CheckCircle2 size={18} className="text-[#D4AF37]" /> ¿Qué incluye tu sesión?
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {selectedService.features.map((item, i) => (
                          <div key={i} className="flex items-start gap-3">
                            <div className="w-5 h-5 rounded-full bg-[#D4AF37]/10 flex items-center justify-center shrink-0 mt-0.5">
                              <CheckCircle2 size={12} className="text-[#D4AF37]" />
                            </div>
                            <span className="text-gray-600 text-sm font-bold leading-snug">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-6 pt-6">
                      <h3 className="flex items-center gap-2 font-black text-[#2D2D2D] uppercase tracking-widest text-xs">
                        <CalendarDays size={18} className="text-[#D4AF37]" /> Selecciona Fecha
                      </h3>
                      
                      <div className="bg-white p-6 rounded-[2.5rem] shadow-lg border border-[#D4AF37]/5">
                        <div className="flex items-center justify-between mb-6 px-2">
                          <button onClick={handlePrevMonth} className="p-2"><ChevronLeft size={20} /></button>
                          <span className="font-black text-xs uppercase">{format(currentMonth, "MMMM yyyy", { locale: es })}</span>
                          <button onClick={handleNextMonth} className="p-2"><ChevronRight size={20} /></button>
                        </div>
                        <div className="grid grid-cols-7 gap-1">
                          {calendarDays.map((day, idx) => {
                            const isPast = isBefore(day, today);
                            const isDisabled = isPast || isAfter(day, maxDate);
                            const isSelected = isSameDay(day, selectedDate);
                            return (
                              <button 
                                key={idx} 
                                disabled={isDisabled}
                                onClick={() => setSelectedDate(day)}
                                className={cn(
                                  "h-10 w-10 mx-auto flex items-center justify-center rounded-xl text-xs transition-all",
                                  !isSameMonth(day, monthStart) && "opacity-0",
                                  isDisabled ? "text-gray-200" : isSelected ? "bg-[#D4AF37] text-white font-black" : "font-bold text-[#2D2D2D]"
                                )}
                              >
                                {format(day, "d")}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4">
                        <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)} placeholder="Nombre Completo" className="w-full bg-white border border-[#D4AF37]/10 p-6 rounded-[2rem] font-bold text-black" />
                        <div className="global-phone-input-container">
                          <PhoneInput international defaultCountry="MX" value={phone} onChange={setPhone} placeholder="WhatsApp para confirmación" className="w-full bg-white border border-[#D4AF37]/10 p-6 rounded-[2rem] font-bold text-black" />
                        </div>
                        <div className="relative">
                          <FileText size={16} className="absolute left-6 top-6 text-[#D4AF37]" />
                          <textarea 
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Notas o solicitudes especiales (opcional)" 
                            className="w-full bg-white border border-[#D4AF37]/10 p-6 pl-14 rounded-[2rem] font-bold text-black min-h-[120px] outline-none"
                          />
                        </div>
                      </div>

                      <button 
                        disabled={!isFormValid}
                        onClick={() => setIsFinished(true)}
                        className={cn(
                          "w-full py-7 font-black rounded-[2.5rem] uppercase tracking-widest text-sm shadow-2xl transition-all",
                          isFormValid ? "bg-[#D4AF37] text-white shadow-[#D4AF37]/30 active:scale-95" : "bg-gray-200 text-gray-400"
                        )}
                      >
                        Agendar Cita
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center text-center py-20 px-6">
                  <div className="w-24 h-24 bg-[#D4AF37] text-white rounded-full flex items-center justify-center mb-8 shadow-2xl shadow-[#D4AF37]/30">
                    <CheckCircle2 size={48} />
                  </div>
                  <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter text-[#2D2D2D]">¡CITA SOLICITADA!</h2>
                  <p className="text-gray-500 font-medium mb-12">
                    Hola <strong>{userName}</strong>, <br />
                    Te contactaremos al <strong>{phone}</strong> vía WhatsApp <br /> 
                    en breve para confirmar tu sesión.
                  </p>
                  
                  <div className="bg-gray-50 p-8 rounded-[3rem] w-full text-left border border-[#D4AF37]/10 space-y-4 shadow-sm mb-12">
                    <p className="font-bold text-gray-400 text-[10px] uppercase tracking-widest border-b pb-4 mb-4">Resumen del Servicio</p>
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-black text-gray-400 uppercase text-[10px]">Tratamiento</span>
                      <span className="font-black text-[#D4AF37]">{selectedService.name}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-black text-gray-400 uppercase text-[10px]">Fecha</span>
                      <span className="font-black text-[#2D2D2D]">{format(selectedDate, "d 'de' MMMM", { locale: es })}</span>
                    </div>
                    {notes && (
                      <div className="flex flex-col gap-1 pt-2">
                        <span className="font-black text-gray-400 uppercase text-[10px]">Notas</span>
                        <span className="font-medium text-[#2D2D2D] text-xs leading-relaxed">{notes}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center pt-4 border-t">
                      <span className="font-black text-gray-400 uppercase text-[10px]">Precio</span>
                      <span className="font-black text-[#2D2D2D] text-xl">${selectedService.price} USD</span>
                    </div>
                  </div>

                  <button onClick={() => { setIsBookingOpen(false); setIsFinished(false); }} className="text-[#D4AF37] font-black uppercase tracking-widest text-xs border-b-2 border-[#D4AF37] pb-1">Cerrar</button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .global-phone-input-container .PhoneInputInput {
          outline: none; background: transparent; font-weight: bold; border: none; width: 100%; color: black;
        }
      `}</style>
    </main>
  );
}