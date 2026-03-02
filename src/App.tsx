import React, { useState } from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  Users, 
  MessageSquare, 
  BookOpen, 
  ArrowRight,
  CheckCircle2,
  XCircle,
  ChevronRight,
  Star
} from 'lucide-react';
import { motion } from 'motion/react';

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 bg-luxury-bg/80 backdrop-blur-md border-b border-white/5">
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 bg-electric-blue rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(0,82,255,0.4)]">
        <Sparkles className="text-white w-6 h-6" />
      </div>
      <span className="text-xl font-bold tracking-tighter">HOSTELITE<span className="text-electric-blue">AI</span></span>
    </div>
    <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
      <a href="#gap" className="hover:text-white transition-colors">El Problema</a>
      <a href="#features" className="hover:text-white transition-colors">Características</a>
      <a href="#authority" className="hover:text-white transition-colors">Metodología</a>
    </div>
    <button className="px-6 py-2.5 bg-white text-luxury-bg rounded-full text-sm font-bold hover:bg-electric-blue hover:text-white transition-all duration-300">
      Empezar Ahora
    </button>
  </nav>
);

const Hero = () => (
  <section className="relative pt-32 pb-20 px-6 overflow-hidden">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-electric-blue/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-electric-blue/10 blur-[120px] rounded-full" />
    </div>
    
    <div className="max-w-5xl mx-auto text-center relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-electric-blue text-xs font-bold uppercase tracking-widest mb-8"
      >
        <Star className="w-3 h-3 fill-current" />
        Hospitalidad Inteligente de Próxima Generación
      </motion.div>
      
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[0.9]"
      >
        Deje de ser un anfitrión, <br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-blue-400">sea una marca de 5 estrellas</span>
      </motion.h1>
      
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed"
      >
        Automatice la excelencia. HostElite AI transforma propiedades ordinarias en experiencias de lujo que dominan los algoritmos de Airbnb y Booking.
      </motion.p>
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <button className="group relative px-8 py-4 bg-electric-blue rounded-full font-bold text-lg overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(0,82,255,0.3)]">
          <div className="absolute inset-0 w-full h-full bg-white/20 -skew-x-12 -translate-x-full group-hover:animate-shine" />
          <span className="relative flex items-center gap-2">
            Escalar mi Negocio <ArrowRight className="w-5 h-5" />
          </span>
        </button>
        <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-full font-bold text-lg hover:bg-white/10 transition-all">
          Ver Demo en Vivo
        </button>
      </motion.div>
    </div>
  </section>
);

const TheGap = () => (
  <section id="gap" className="py-24 px-6">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-bold mb-4">El Abismo de la Hospitalidad</h2>
        <p className="text-white/60">¿Por qué el 95% de los anfitriones nunca logran escalar?</p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8">
        {/* The Chaos */}
        <motion.div 
          whileHover={{ y: -10 }}
          className="p-12 rounded-[3rem] bg-red-500/5 border border-red-500/10"
        >
          <div className="w-12 h-12 bg-red-500/20 rounded-2xl flex items-center justify-center mb-6">
            <XCircle className="text-red-500 w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold mb-6">El Host Tradicional (Caos)</h3>
          <ul className="space-y-4">
            {[
              "Mensajes manuales a las 3 AM",
              "Manuales en papel que nadie lee",
              "Dependencia total del azar del algoritmo",
              "Reseñas de 4 estrellas por 'falta de comunicación'",
              "Ingresos estancados por falta de estrategia"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-white/40">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500/40 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* The Elite */}
        <motion.div 
          whileHover={{ y: -10 }}
          className="p-12 rounded-[3rem] bg-electric-blue/5 border border-electric-blue/20 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-8">
            <Sparkles className="text-electric-blue/20 w-24 h-24" />
          </div>
          <div className="w-12 h-12 bg-electric-blue/20 rounded-2xl flex items-center justify-center mb-6">
            <CheckCircle2 className="text-electric-blue w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold mb-6">El Anfitrión Elite (Libertad)</h3>
          <ul className="space-y-4">
            {[
              "Conserje IA disponible 24/7 en 15 idiomas",
              "Manuales digitales inmersivos con video",
              "Optimización algorítmica diaria de precios",
              "Marca personal consistente y memorable",
              "Crecimiento predecible y automatizado"
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-white/80">
                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-electric-blue shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  </section>
);

const Features = () => {
  const features = [
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: "Conserje IA 24/7",
      description: "Responda instantáneamente a cualquier duda del huésped. Desde '¿cómo funciona el AC?' hasta recomendaciones locales, con el tono de un hotel de 5 estrellas.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: "Manuales Digitales",
      description: "Elimine las llamadas innecesarias. Guías visuales interactivas que sus huéspedes amarán y que reducen el soporte operativo en un 80%.",
      color: "from-purple-500 to-electric-blue"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "ROI de Algoritmo",
      description: "Nuestra IA analiza las métricas de Airbnb para ajustar su posicionamiento. Suba en los rankings y aumente su tasa de ocupación sin esfuerzo.",
      color: "from-electric-blue to-indigo-500"
    }
  ];

  return (
    <section id="features" className="py-24 px-6 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Tecnología de Alto Impacto</h2>
          <p className="text-white/60">Diseñado para la exclusividad, construido para la escala.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.02 }}
              className="p-10 rounded-[3rem] bg-white/5 border border-white/10 hover:border-electric-blue/30 transition-all group"
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform`}>
                {f.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
              <p className="text-white/50 leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Authority = () => (
  <section id="authority" className="py-24 px-6">
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
      <div className="lg:w-1/2">
        <div className="inline-block px-4 py-1 rounded-full bg-electric-blue/10 text-electric-blue text-xs font-bold mb-6">
          LA CIENCIA DEL ÉXITO
        </div>
        <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
          La Ecuación que domina <br />
          <span className="text-electric-blue">el Ranking de Airbnb</span>
        </h2>
        <div className="space-y-8">
          {[
            {
              title: "Velocidad de Respuesta < 1 min",
              desc: "Nuestra IA garantiza respuestas en segundos, el factor #1 para el algoritmo de posicionamiento."
            },
            {
              title: "Consistencia de 5 Estrellas",
              desc: "Al eliminar errores humanos y malentendidos, su perfil se vuelve un imán de reseñas perfectas."
            },
            {
              title: "Retención y Marca",
              desc: "Los huéspedes no olvidan una experiencia digital fluida. Aumente sus reservas directas."
            }
          ].map((item, i) => (
            <div key={i} className="flex gap-4">
              <div className="mt-1 w-6 h-6 rounded-full bg-electric-blue/20 flex items-center justify-center shrink-0">
                <ChevronRight className="w-4 h-4 text-electric-blue" />
              </div>
              <div>
                <h4 className="font-bold text-xl mb-2">{item.title}</h4>
                <p className="text-white/50">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="lg:w-1/2 relative">
        <div className="absolute inset-0 bg-electric-blue/20 blur-[100px] rounded-full" />
        <div className="relative p-8 rounded-[3rem] bg-white/5 border border-white/10 backdrop-blur-xl">
          <div className="flex items-center justify-between mb-8">
            <span className="font-bold">Rendimiento del Listado</span>
            <span className="text-emerald-400 font-mono">+42% este mes</span>
          </div>
          <div className="space-y-6">
            {[85, 92, 78, 98].map((w, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-xs text-white/40">
                  <span>Métrica {i + 1}</span>
                  <span>{w}%</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${w}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full bg-electric-blue" 
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 p-6 rounded-2xl bg-electric-blue/10 border border-electric-blue/20 text-center">
            <p className="text-sm font-medium text-electric-blue">
              "HostElite AI duplicó mis ingresos en solo 3 meses."
            </p>
            <p className="text-xs text-white/40 mt-2">— Propietario de 12 unidades en Madrid</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const LeadForm = () => {
  const [email, setEmail] = useState('');
  const [properties, setProperties] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-3xl mx-auto relative z-10">
        <div className="p-12 md:p-20 rounded-[4rem] bg-gradient-to-b from-white/10 to-transparent border border-white/10 text-center">
          {!submitted ? (
            <>
              <h2 className="text-4xl font-bold mb-6">Únase a la Elite</h2>
              <p className="text-white/60 mb-10">
                Estamos aceptando un número limitado de nuevos anfitriones este mes para garantizar la calidad del servicio.
              </p>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input 
                  type="email" 
                  placeholder="Su correo electrónico profesional"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-8 py-5 rounded-full bg-white/5 border border-white/10 focus:border-electric-blue outline-none transition-all text-lg"
                />
                <select 
                  required
                  value={properties}
                  onChange={(e) => setProperties(e.target.value)}
                  className="w-full px-8 py-5 rounded-full bg-white/5 border border-white/10 focus:border-electric-blue outline-none transition-all text-lg appearance-none text-white/60"
                >
                  <option value="" disabled>Cantidad de propiedades</option>
                  <option value="1-3">1 - 3 Propiedades</option>
                  <option value="4-10">4 - 10 Propiedades</option>
                  <option value="10+">Más de 10 Propiedades</option>
                </select>
                <button className="w-full py-5 bg-electric-blue rounded-full font-bold text-xl hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-electric-blue/20">
                  Solicitar Acceso Exclusivo
                </button>
              </form>
              <p className="text-xs text-white/30 mt-6 flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4" /> Sus datos están protegidos con encriptación de grado bancario.
              </p>
            </>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-10"
            >
              <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="text-emerald-500 w-10 h-10" />
              </div>
              <h3 className="text-3xl font-bold mb-4">¡Solicitud Recibida!</h3>
              <p className="text-white/60">
                Un consultor de HostElite AI revisará su perfil y se pondrá en contacto en las próximas 24 horas.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 px-8 border-t border-white/5 text-center text-white/40 text-sm">
    <div className="flex items-center justify-center gap-2 mb-6">
      <Sparkles className="text-electric-blue w-5 h-5" />
      <span className="font-bold tracking-tighter text-white">HOSTELITE<span className="text-electric-blue">AI</span></span>
    </div>
    <p>© 2024 HostElite AI. Todos los derechos reservados.</p>
    <div className="flex justify-center gap-6 mt-4">
      <a href="#" className="hover:text-white transition-colors">Privacidad</a>
      <a href="#" className="hover:text-white transition-colors">Términos</a>
      <a href="#" className="hover:text-white transition-colors">Contacto</a>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-electric-blue selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <TheGap />
        <Features />
        <Authority />
        <LeadForm />
      </main>
      <Footer />
    </div>
  );
}
