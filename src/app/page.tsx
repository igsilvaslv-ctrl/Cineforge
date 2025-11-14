"use client";

import { Sparkles, Video, Wand2, Zap, Brain, Mic, Type, Film, Download, Cloud, DollarSign, TrendingUp, Users, Award, Check, Star, Play, ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#121212] text-white overflow-hidden">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#8B5CF6] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-[#00B4D8] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-[#8B5CF6] rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 border-b border-white/10 backdrop-blur-xl bg-[#121212]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#8B5CF6] to-[#00B4D8] rounded-lg flex items-center justify-center">
                <Video className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#00B4D8] bg-clip-text text-transparent">
                CineForge AI
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#recursos" className="text-gray-300 hover:text-white transition-colors">Recursos</a>
              <a href="#como-funciona" className="text-gray-300 hover:text-white transition-colors">Como Funciona</a>
              <a href="#planos" className="text-gray-300 hover:text-white transition-colors">Planos</a>
              <a href="#afiliados" className="text-gray-300 hover:text-white transition-colors">Afiliados</a>
              <button className="px-6 py-2.5 bg-gradient-to-r from-[#8B5CF6] to-[#00B4D8] rounded-lg font-semibold hover:shadow-lg hover:shadow-[#8B5CF6]/50 transition-all duration-300 hover:scale-105">
                Começar Grátis
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-4 border-t border-white/10">
              <a href="#recursos" className="block text-gray-300 hover:text-white transition-colors">Recursos</a>
              <a href="#como-funciona" className="block text-gray-300 hover:text-white transition-colors">Como Funciona</a>
              <a href="#planos" className="block text-gray-300 hover:text-white transition-colors">Planos</a>
              <a href="#afiliados" className="block text-gray-300 hover:text-white transition-colors">Afiliados</a>
              <button className="w-full px-6 py-2.5 bg-gradient-to-r from-[#8B5CF6] to-[#00B4D8] rounded-lg font-semibold">
                Começar Grátis
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-[#8B5CF6]/30 rounded-full backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
              <span className="text-sm text-gray-300">Transforme palavras em vídeos épicos com IA</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
              Transforme Suas Ideias em{" "}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#00B4D8] bg-clip-text text-transparent">
                Vídeos Incríveis
              </span>
              <br />
              com o Poder da IA
            </h1>

            <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
              Com o CineForge AI, você cria vídeos profissionais para YouTube, Reels, Shorts e TikTok em minutos — com legendas automáticas, vozes realistas, transições cinematográficas e efeitos visuais de última geração. Tudo isso sem precisar editar nada.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button className="group px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#00B4D8] rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-[#8B5CF6]/50 transition-all duration-300 hover:scale-105 flex items-center gap-2">
                <Video className="w-5 h-5" />
                Começar Agora — É Grátis!
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-semibold text-lg hover:bg-white/10 transition-all duration-300 flex items-center gap-2">
                <Play className="w-5 h-5" />
                Ver Demonstração
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 max-w-4xl mx-auto">
              {[
                { value: "50K+", label: "Vídeos Criados" },
                { value: "10K+", label: "Criadores Ativos" },
                { value: "4.9/5", label: "Avaliação" },
                { value: "99%", label: "Satisfação" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold bg-gradient-to-r from-[#8B5CF6] to-[#00B4D8] bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section id="como-funciona" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold">
              Crie Vídeos Épicos em{" "}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#00B4D8] bg-clip-text text-transparent">
                3 Passos Simples
              </span>
            </h2>
            <p className="text-xl text-gray-400">Nunca foi tão fácil criar vídeos que chamam atenção e geram engajamento</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                icon: Type,
                title: "Escreva ou cole seu roteiro",
                description: "Dê à IA uma ideia, um texto ou um áudio.",
              },
              {
                step: "02",
                icon: Wand2,
                title: "Escolha o estilo do vídeo",
                description: "Motivacional, educativo, comercial, narrativo — você decide.",
              },
              {
                step: "03",
                icon: Zap,
                title: "Gere seu vídeo com um clique",
                description: "Em segundos, o CineForge AI entrega um vídeo completo com legendas, voz e efeitos automáticos.",
              },
            ].map((step, index) => (
              <div
                key={index}
                className="relative group p-8 bg-white/5 border border-white/10 rounded-2xl hover:border-[#8B5CF6]/50 transition-all duration-300 hover:scale-105"
              >
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-[#8B5CF6] to-[#00B4D8] rounded-xl flex items-center justify-center font-bold text-lg">
                  {step.step}
                </div>
                <step.icon className="w-12 h-12 text-[#8B5CF6] mb-4" />
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recursos */}
      <section id="recursos" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold">
              Tudo Que Você Precisa Para Criar{" "}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#00B4D8] bg-clip-text text-transparent">
                Conteúdo de Alto Nível
              </span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Brain,
                title: "Inteligência Artificial Criativa",
                description: "Transforma texto em vídeo automaticamente.",
              },
              {
                icon: Mic,
                title: "Vozes Realistas",
                description: "Escolha entre narradores humanos e vozes premium com emoção natural.",
              },
              {
                icon: Type,
                title: "Legendas Automáticas",
                description: "Sincronizadas com o áudio e totalmente editáveis.",
              },
              {
                icon: Film,
                title: "Transições e Efeitos Profissionais",
                description: "Estilo cinematográfico, sem precisar editar manualmente.",
              },
              {
                icon: Download,
                title: "Exportação em Alta Resolução",
                description: "Baixe seus vídeos em 1080p ou 4K.",
              },
              {
                icon: Cloud,
                title: "Tudo Online",
                description: "Sem precisar baixar programas pesados.",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="p-6 bg-white/5 border border-white/10 rounded-xl hover:border-[#8B5CF6]/50 transition-all duration-300 hover:scale-105"
              >
                <feature.icon className="w-10 h-10 text-[#00B4D8] mb-4" />
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Afiliados */}
      <section id="afiliados" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold">
              Transforme Seu Conteúdo em{" "}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#00B4D8] bg-clip-text text-transparent">
                Renda
              </span>
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Além de criar vídeos incríveis, você pode ganhar dinheiro promovendo a plataforma. Cada vez que alguém assina um plano através do seu link, você recebe uma comissão automática.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              {
                icon: DollarSign,
                title: "Painel de afiliado",
                description: "Relatórios em tempo real",
              },
              {
                icon: TrendingUp,
                title: "Links únicos",
                description: "Rastreáveis e personalizados",
              },
              {
                icon: Users,
                title: "Sistema de níveis",
                description: "Bronze, Prata, Ouro e Diamante",
              },
              {
                icon: Award,
                title: "Pagamento rápido",
                description: "Via Pix automaticamente",
              },
            ].map((benefit, index) => (
              <div
                key={index}
                className="p-6 bg-white/5 border border-white/10 rounded-xl text-center hover:border-[#8B5CF6]/50 transition-all duration-300"
              >
                <benefit.icon className="w-12 h-12 text-[#8B5CF6] mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">{benefit.title}</h3>
                <p className="text-gray-400 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <button className="px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#00B4D8] rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-[#8B5CF6]/50 transition-all duration-300 hover:scale-105">
              Crie sua conta e ative seu link de afiliado agora mesmo!
            </button>
          </div>
        </div>
      </section>

      {/* Planos */}
      <section id="planos" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold">
              Escolha Seu Plano e{" "}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#00B4D8] bg-clip-text text-transparent">
                Comece a Criar Hoje
              </span>
            </h2>
            <p className="text-xl text-gray-400">
              Seja você um criador iniciante ou um profissional, o CineForge AI tem o plano ideal para o seu nível.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Free Plan",
                price: "R$ 0",
                period: "/mês",
                description: "Perfeito para começar",
                features: [
                  "3 vídeos por mês",
                  "Acesso básico à IA",
                  "Exportação em 720p",
                  "Legendas automáticas",
                  "Marca d'água CineForge",
                ],
                cta: "Começar Grátis",
                popular: false,
              },
              {
                name: "Pro Plan",
                price: "R$ 97",
                period: "/mês",
                description: "Para criadores sérios",
                features: [
                  "Vídeos ilimitados",
                  "Vozes premium",
                  "Exportação em 1080p",
                  "Efeitos avançados",
                  "Sem marca d'água",
                  "Suporte prioritário",
                ],
                cta: "Assinar Pro",
                popular: true,
              },
              {
                name: "Creator Plus",
                price: "R$ 197",
                period: "/mês",
                description: "Máximo desempenho",
                features: [
                  "Tudo do Pro Plan",
                  "Exportação em 4K",
                  "Renderização prioritária",
                  "Acesso antecipado",
                  "API personalizada",
                  "Gerente de conta dedicado",
                ],
                cta: "Assinar Creator Plus",
                popular: false,
              },
            ].map((plan, index) => (
              <div
                key={index}
                className={`relative p-8 rounded-2xl border transition-all duration-300 hover:scale-105 ${
                  plan.popular
                    ? "bg-gradient-to-br from-[#8B5CF6]/20 to-[#00B4D8]/20 border-[#8B5CF6]"
                    : "bg-white/5 border-white/10 hover:border-[#8B5CF6]/50"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-[#8B5CF6] to-[#00B4D8] rounded-full text-sm font-semibold">
                    Mais Popular
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{plan.description}</p>
                  <div className="flex items-end justify-center gap-1">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    <span className="text-gray-400 mb-2">{plan.period}</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#00B4D8] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
                    plan.popular
                      ? "bg-gradient-to-r from-[#8B5CF6] to-[#00B4D8] hover:shadow-2xl hover:shadow-[#8B5CF6]/50"
                      : "bg-white/10 hover:bg-white/20"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold">
              O Que{" "}
              <span className="bg-gradient-to-r from-[#8B5CF6] to-[#00B4D8] bg-clip-text text-transparent">
                Criadores Reais
              </span>
              {" "}Estão Dizendo
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Lucas Almeida",
                role: "Criador de Conteúdo",
                content: "O CineForge AI mudou totalmente meu processo de criação. Faço vídeos para o YouTube 5x mais rápido.",
                rating: 5,
              },
              {
                name: "Carla Menezes",
                role: "Influencer Digital",
                content: "Parece mágica! Eu só escrevo meu texto e tenho um vídeo completo, com voz e tudo!",
                rating: 5,
              },
              {
                name: "João Prado",
                role: "Editor Freelancer",
                content: "Além de usar, ainda ganho dinheiro como afiliado! É uma renda extra incrível.",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="p-6 bg-white/5 border border-white/10 rounded-xl hover:border-[#8B5CF6]/50 transition-all duration-300"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#8B5CF6] text-[#8B5CF6]" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 leading-relaxed">{testimonial.content}</p>
                <div>
                  <div className="font-bold">{testimonial.name}</div>
                  <div className="text-sm text-gray-400">{testimonial.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="relative z-10 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl sm:text-5xl font-bold">
            Crie. Inspire. Lucre.{" "}
            <span className="bg-gradient-to-r from-[#8B5CF6] to-[#00B4D8] bg-clip-text text-transparent">
              Tudo com o CineForge AI.
            </span>
          </h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            A nova era dos vídeos automáticos já começou. Não perca mais tempo com edições demoradas. Deixe a IA fazer o trabalho pesado por você e concentre-se no que realmente importa: suas ideias.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button className="group px-8 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#00B4D8] rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-[#8B5CF6]/50 transition-all duration-300 hover:scale-105 flex items-center gap-2">
              <Video className="w-5 h-5" />
              Comece Agora Gratuitamente
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <p className="text-sm text-gray-500">Leva menos de 60 segundos para criar sua conta.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#8B5CF6] to-[#00B4D8] rounded-lg flex items-center justify-center">
                  <Video className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">CineForge AI</span>
              </div>
              <p className="text-gray-400 text-sm">
                Transforme palavras em vídeos épicos com o poder da Inteligência Artificial.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Produto</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#recursos" className="hover:text-white transition-colors">Recursos</a></li>
                <li><a href="#planos" className="hover:text-white transition-colors">Planos</a></li>
                <li><a href="#afiliados" className="hover:text-white transition-colors">Afiliados</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Empresa</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contato</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Suporte</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Política de Privacidade</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 CineForge AI. Todos os direitos reservados.
            </p>
            <div className="flex gap-6 text-gray-400">
              <a href="#" className="hover:text-white transition-colors">YouTube</a>
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <a href="#" className="hover:text-white transition-colors">TikTok</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
