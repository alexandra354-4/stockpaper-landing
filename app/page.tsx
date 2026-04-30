"use client";

import React, { useState } from 'react';
import Image from 'next/image'; 

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#030712] text-white font-sans selection:bg-indigo-500/30 scroll-smooth">
      
      {/* BACKGROUND DECORATION */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-indigo-600/10 blur-[120px]" />
        <div className="absolute top-[40%] -right-[10%] w-[30%] h-[50%] rounded-full bg-purple-600/10 blur-[120px]" />
      </div>

      {/* NAVBAR ACTUALIZADO */}
<header className="fixed w-full top-0 z-50 bg-[#030712]/60 backdrop-blur-xl border-b border-white/5">
  <div className="max-w-7xl mx-auto flex justify-between items-center p-4 md:p-5">
    
    {/* LOGO (Lleva al Hero/Inicio) */}
    <div onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="flex items-center gap-3 group cursor-pointer z-50">
      <div className="relative w-10 h-10 overflow-hidden rounded-lg border border-white/10 group-hover:scale-110 transition-transform">
        <img 
          src="/logo.jpg" 
          alt="StockPaper Logo" 
          className="object-cover w-full h-full"
        />
      </div>
      <span className="font-black text-lg md:text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
        StockPaper
      </span>
    </div>

          {/* Menú Desktop */}
          <nav className="hidden lg:flex gap-8 text-sm font-medium text-gray-400">
            <a href="#problema" className="hover:text-indigo-400 transition-colors">Problema</a>
            <a href="#objetivo" className="hover:text-indigo-400 transition-colors">Objetivo</a>
            <a href="#funciones" className="hover:text-indigo-400 transition-colors">Funcionalidades</a>
            <a href="#stack" className="hover:text-indigo-400 transition-colors">Tecnología</a>
            <a href="#equipo" className="hover:text-indigo-400 transition-colors">Equipo</a>
          </nav>

          {/* Botón Hamburguesa */}
          <button 
            className="lg:hidden z-50 p-2 text-2xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>

          {/* Menú Lateral (Side Menu) mejorado */}
          <div className={`fixed top-0 right-0 h-screen w-[70%] bg-[#030712] border-l border-white/10 flex flex-col items-center justify-center gap-8 text-xl font-bold transition-transform duration-500 lg:hidden z-40 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
            <a href="#problema" onClick={() => setIsMenuOpen(false)}>Problema</a>
            <a href="#objetivo" onClick={() => setIsMenuOpen(false)}>Objetivo</a>
            <a href="#funciones" onClick={() => setIsMenuOpen(false)}>Funcionalidades</a>
            <a href="#stack" onClick={() => setIsMenuOpen(false)}>Tecnología</a>
            <a href="#equipo" onClick={() => setIsMenuOpen(false)}>Equipo</a>
            {/* Cambio aquí: texto y acción */}
  <button 
    onClick={() => { document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' }); setIsMenuOpen(false); }} 
    className="bg-indigo-600 px-8 py-3 rounded-2xl text-lg"
  >
    Contactanos
  </button>
</div>

{/* BOTÓN NAVBAR DESKTOP actualizado */}
<button 
  onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
  className="hidden lg:block bg-indigo-600 hover:bg-indigo-500 px-6 py-2 rounded-full text-sm font-bold transition-all shadow-lg shadow-indigo-600/20"
>
  Contactanos
</button>
  </div>
</header>
      
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex flex-col justify-center items-center text-center px-6 pt-24 pb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] md:text-xs font-bold mb-8 uppercase tracking-widest">
          ⚡ Innovación en Gestión de Papelerías
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-8xl font-black mb-6 leading-tight tracking-tight">
          Control total de tu <br />
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            inventario y créditos.
          </span>
        </h1>

        <p className="text-base md:text-xl text-gray-400 max-w-2xl mb-12 leading-relaxed">
          Diseñado para la <strong>Papelería Yusuqui</strong>. StockPaper elimina el caos de los registros manuales 
          y automatiza tus procesos administrativos con una interfaz moderna.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
  {/* Cambio aquí: de Contactanos a Nuestra Misión */}
  <button 
    onClick={() => document.getElementById('mision')?.scrollIntoView({ behavior: 'smooth' })} 
    className="bg-white text-black px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-200 transition-all text-center"
  >
    Nuestra Misión
  </button>
  <a href="#problema" className="bg-white/5 border border-white/10 backdrop-blur-md px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all text-center">
    Saber más
  </a>
</div>
      </section>

      {/* SECCIÓN: EL PROBLEMA */}
      <section id="problema" className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-indigo-500 font-bold uppercase tracking-widest text-sm mb-4">El Dolor del Negocio</h2>
            <h3 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">¿Por qué StockPaper?</h3>
            <p className="text-gray-400 text-lg mb-8">
              Según nuestro análisis en la <strong>Papelería Yusuqui</strong>, la gestión manual genera:
            </p>
            <ul className="space-y-4">
              {[
                { t: "Inconsistencias", d: "Errores humanos en el conteo de existencias." },
                { t: "Deudas Olvidadas", d: "Dificultad para rastrear abonos y saldos pendientes." },
                { t: "Falta de Datos", d: "Imposibilidad de generar reportes de ventas en tiempo real." }
              ].map((item, i) => (
                <li key={i} className="flex gap-4 p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                  <span className="text-indigo-500 font-bold">0{i+1}.</span>
                  <div>
                    <h4 className="font-bold text-white">{item.t}</h4>
                    <p className="text-sm text-gray-500">{item.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="order-1 lg:order-2 bg-gradient-to-br from-indigo-500/20 to-purple-600/20 rounded-[40px] p-8 md:p-12 border border-white/10 text-center">
            <span className="text-6xl md:text-8xl block mb-6">📉</span>
            <p className="text-2xl font-medium italic opacity-80">
              "Buscamos reducir en un 100% los errores de registro manual para el final del despliegue."
            </p>
          </div>
        </div>
      </section>
      {/* SECCIÓN: A QUIÉN VA DIRIGIDO */}
<section id="objetivo" className="max-w-7xl mx-auto px-6 py-24 relative">
  {/* Decoración sutil de fondo */}
  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

  <div className="text-center mb-16">
    <h2 className="text-indigo-500 font-bold uppercase tracking-widest text-sm mb-4">Usuarios Clave</h2>
    <h3 className="text-4xl md:text-6xl font-black">¿Para quién es StockPaper?</h3>
  </div>

  <div className="grid md:grid-cols-2 gap-8 relative z-10">
    {/* Tarjeta 1: Administradores */}
    <div className="bg-white/[0.03] border border-white/10 p-8 md:p-12 rounded-[40px] hover:bg-white/[0.05] transition-all group">
      <div className="w-16 h-16 bg-indigo-600/20 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
        💼
      </div>
      <h4 className="text-2xl font-bold mb-4">Administradores y Empleados</h4>
      <p className="text-gray-400 leading-relaxed">
        Diseñado específicamente para propietarios de papelerías (como la <strong>Papelería Yusuqui</strong>) que necesitan dejar atrás las libretas y hojas sueltas para profesionalizar su control de deudas y existencias.
      </p>
    </div>

    {/* Tarjeta 2: Personal de Ventas */}
    <div className="bg-white/[0.03] border border-white/10 p-8 md:p-12 rounded-[40px] hover:bg-white/[0.05] transition-all group">
      <div className="w-16 h-16 bg-purple-600/20 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform">
        ⚡
      </div>
      <h4 className="text-2xl font-bold mb-4">Operadores de Punto de Venta</h4>
      <p className="text-gray-400 leading-relaxed">
        Para el personal que requiere una herramienta rápida e intuitiva para registrar ventas, verificar precios al instante y consultar saldos de clientes sin hacer esperar a las personas.
      </p>
    </div>
  </div>
</section>

{/* SECCIÓN: SOBRE STOCKPAPER (INFORMACIÓN ADICIONAL) */}
<section id="mision" className="py-24 px-6 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent">  <div className="max-w-4xl mx-auto text-center">
    <div className="inline-block p-1 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 mb-8">
      <div className="bg-[#030712] rounded-[14px] px-6 py-2 text-sm font-bold">
        Nuestra Misión
      </div>
    </div>
    <h3 className="text-3xl md:text-5xl font-bold mb-8 italic">
      "Transformamos la gestión tradicional en una experiencia digital eficiente."
    </h3>
    <p className="text-gray-400 text-lg md:text-xl leading-relaxed">
      StockPaper no es solo un software de inventario; es un ecosistema desarrollado por estudiantes de Ingeniería de Sistemas para resolver problemas reales del comercio local. Buscamos centralizar la información bajo estándares modernos de seguridad y disponibilidad en la nube.
    </p>
  </div>
</section>

      {/* FUNCIONALIDADES CLAVE */}
      <section id="funciones" className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4 text-white">Módulos del Sistema</h2>
          <p className="text-gray-400">Todo lo definido en nuestra Ruta Crítica del proyecto.</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card 
            icon="📦" 
            title="Gestión de Inventario" 
            desc="Control estricto de productos con alertas automáticas de stock bajo y registro de entradas." 
          />
          <Card 
            icon="💳" 
            title="Control de Créditos" 
            desc="Seguimiento de deudas por cliente, registro de abonos históricos y saldos actuales." 
          />
          <Card 
            icon="📊" 
            title="Reportes de Ventas" 
            desc="Visualización de ingresos diarios y mensuales para una mejor toma de decisiones." 
          />
          <Card 
            icon="🔐" 
            title="Autenticación Segura" 
            desc="Módulo de seguridad para proteger los datos financieros de la papelería." 
          />
          <Card 
            icon="👥" 
            title="Gestión de Clientes" 
            desc="Base de datos centralizada con información de contacto y perfiles de compra." 
          />
          <Card 
            icon="☁️" 
            title="Sincronización Cloud" 
            desc="Acceso a la información desde cualquier lugar gracias al despliegue en VPS." 
          />
        </div>
      </section>

      {/* SECCIÓN: STACK TECNOLÓGICO - ENFOQUE INGENIERÍA */}
<section id="stack" className="py-24 bg-white/[0.01] border-y border-white/5">
  <div className="max-w-6xl mx-auto px-6">
    <div className="text-center mb-16">
      <h2 className="text-indigo-500 font-bold uppercase tracking-[0.3em] text-xs mb-4">Infraestructura y Despliegue</h2>
      <h3 className="text-3xl md:text-4xl font-black">Stack tecnológico MVP</h3>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Backend */}
      <div className="p-8 bg-[#0a0f1d] border border-white/5 rounded-[32px] hover:bg-white/[0.04] transition-all group">
        <div className="text-4xl mb-6 group-hover:scale-110 transition-transform">🐍</div>
        <h4 className="text-indigo-400 font-bold mb-3">Django (Python)</h4>
        <ul className="text-[11px] text-gray-500 space-y-2 leading-relaxed">
          <li>• Desarrollo ágil y estructurado</li>
          <li>• Autenticación y ORM integrado</li>
          <li>• Seguridad nativa de datos</li>
        </ul>
      </div>

      {/* Arquitectura */}
      <div className="p-8 bg-[#0a0f1d] border border-white/5 rounded-[32px] hover:bg-white/[0.04] transition-all group">
        <div className="text-4xl mb-6 group-hover:scale-110 transition-transform">🏗️</div>
        <h4 className="text-purple-400 font-bold mb-3">Patrón MTV</h4>
        <ul className="text-[11px] text-gray-500 space-y-2 leading-relaxed">
          <li>• Modelo: Gestión de datos</li>
          <li>• Vista: Lógica de solicitudes</li>
          <li>• Plantilla: Interfaz funcional</li>
        </ul>
      </div>

      {/* Base de Datos */}
      <div className="p-8 bg-[#0a0f1d] border border-white/5 rounded-[32px] hover:bg-white/[0.04] transition-all group">
        <div className="text-4xl mb-6 group-hover:scale-110 transition-transform">🗄️</div>
        <h4 className="text-pink-400 font-bold mb-3">SQLite3</h4>
        <ul className="text-[11px] text-gray-500 space-y-2 leading-relaxed">
          <li>• Consistencia en etapa inicial</li>
          <li>• Integración automática</li>
          <li>• Cero configuración adicional</li>
        </ul>
      </div>

      {/* Despliegue */}
      <div className="p-8 bg-[#0a0f1d] border border-white/5 rounded-[32px] hover:bg-white/[0.04] transition-all group">
        <div className="text-4xl mb-6 group-hover:scale-110 transition-transform">🌐</div>
        <h4 className="text-white font-bold mb-3">Hostinger VPS</h4>
        <ul className="text-[11px] text-gray-500 space-y-2 leading-relaxed">
          <li>• Servidor Nginx/Apache</li>
          <li>• Control total del entorno</li>
          <li>• Despliegue en entorno real</li>
        </ul>
      </div>
    </div>
  </div>
</section>

      {/* EQUIPO */}
      <section id="equipo" className="py-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-black mb-2">Equipo de Ingeniería</h2>
          <p className="text-gray-500 mb-20 italic">Universidad Popular del Cesar - Seccional Aguachica</p>
          
          <div className="grid sm:grid-cols-2 gap-16 lg:gap-32 max-w-4xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-3xl bg-gradient-to-tr from-indigo-500 to-purple-600 p-1 mb-6 rotate-3">
                <div className="w-full h-full rounded-3xl bg-gray-900 flex items-center justify-center text-4xl">👩‍💻</div>
              </div>
              <h3 className="text-2xl font-bold">Alexandra Bautista</h3>
              <p className="text-indigo-400 font-medium">Directora de Proyecto</p>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-32 h-32 rounded-3xl bg-gradient-to-tr from-purple-500 to-pink-600 p-1 mb-6 -rotate-3">
                <div className="w-full h-full rounded-3xl bg-gray-900 flex items-center justify-center text-4xl">👩‍💻</div>
              </div>
              <h3 className="text-2xl font-bold">Maireth Márquez</h3>
              <p className="text-purple-400 font-medium">Lead Developer</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA / CONTACTO */}
      <section id="contacto" className="px-6 pb-32">
        <div className="max-w-5xl mx-auto bg-gradient-to-br from-indigo-600 to-purple-800 rounded-[40px] p-8 md:p-16 text-center shadow-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-black mb-6">Únete a la evolución</h2>
            <p className="text-indigo-100 mb-10 text-lg opacity-80">Estamos terminando el MVP. Déjanos tu correo para darte acceso prioritario.</p>
            <form className="flex flex-col md:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => { e.preventDefault(); alert("¡Registro exitoso!"); }}>
              <input 
                type="email" 
                required
                placeholder="tu@correo.com" 
                className="flex-1 px-6 py-4 rounded-2xl bg-white/10 border border-white/20 outline-none focus:ring-2 focus:ring-white/50 text-white placeholder:text-white/40"
              />
              <button className="bg-white text-indigo-700 px-8 py-4 rounded-2xl font-black hover:scale-105 transition-transform">
                Enviar
              </button>
            </form>
          </div>
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 py-12 text-center text-gray-600 text-xs md:text-sm font-medium">
        <p className="mb-2">© 2026 StockPaper Project • Ingeniería de Software II</p>
        <p className="opacity-50 uppercase tracking-widest">Aguachica - Cesar - Colombia</p>
      </footer>

    </main>
  );
}

// COMPONENTE PARA TARJETAS
function Card({ icon, title, desc }: { icon: string, title: string, desc: string }) {
  return (
    <div className="group p-8 rounded-[32px] bg-white/[0.02] border border-white/5 hover:border-indigo-500/50 hover:bg-white/[0.04] transition-all duration-500">
      <div className="text-4xl mb-6 group-hover:scale-125 transition-transform duration-300 origin-left">{icon}</div>
      <h3 className="text-xl font-bold mb-3 text-white group-hover:text-indigo-400 transition-colors">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}