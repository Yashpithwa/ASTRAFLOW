"use client"

import { useEffect, useState } from "react"

import { Link, useNavigate } from "react-router-dom";

import {
  Mail,
  Sparkles,
  Upload,
  BarChart3,
  ArrowRight,
  Check,
  MessageCircle,
  X,
  Zap,
  Shield,
  Clock,
  Star,
  Users,
  TrendingUp,
  Globe,
  Lock,
  Cpu,
  Send,
  CheckCircle2,
} from "lucide-react"

/**
 * ASTRAFLOW Landing Page
 * Production-ready, self-contained React component
 * Features: Animations, responsive design, floating chatbot, gradient effects
 */

export default function LandingPage() {
  const [chatOpen, setChatOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [chatMessages, setChatMessages] = useState([
    {
      type: "bot",
      text: "Hi! I'm your AI assistant. How can I help you automate your Gmail today?",
    },
  ])
  const [chatInput, setChatInput] = useState("")

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSendMessage = () => {
    if (chatInput.trim()) {
      setChatMessages([...chatMessages, { type: "user", text: chatInput }])
      setChatInput("")
      // Simulate bot response
      setTimeout(() => {
        setChatMessages((prev) => [
          ...prev,
          {
            type: "bot",
            text: "Thanks for your message! Our team will get back to you shortly. In the meantime, check out our features above!",
          },
        ])
      }, 1000)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-black/95 backdrop-blur-lg shadow-lg shadow-gray-900/50 border-b border-gray-800"
            : "bg-black/80 backdrop-blur-md border-b border-gray-900"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-700 via-gray-600 to-gray-500 flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 cursor-pointer">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                ASTRAFLOW
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-gray-400 hover:text-white transition-colors font-medium">
                Features
              </a>
              <a href="#process" className="text-gray-400 hover:text-white transition-colors font-medium">
                How it works
              </a>
              <a href="#testimonials" className="text-gray-400 hover:text-white transition-colors font-medium">
                Testimonials
              </a>
              <a href="#pricing" className="text-gray-400 hover:text-white transition-colors font-medium">
                Pricing
              </a>
              <Link to='/login'>
              <button className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-gray-700 to-gray-600 text-white font-semibold hover:shadow-xl hover:shadow-gray-700/50 hover:scale-105 transition-all duration-300 hover:-translate-y-0.5">
                Get Started
              </button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-white">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gray-800 rounded-full mix-blend-lighten filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute top-40 right-10 w-72 h-72 bg-gray-700 rounded-full mix-blend-lighten filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-gray-800 rounded-full mix-blend-lighten filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div className="space-y-8 animate-fade-in-up">
              <div className="inline-block animate-fade-in">
                <span className="px-4 py-2 rounded-full bg-gradient-to-r from-gray-800 to-gray-700 text-gray-300 text-sm font-semibold border border-gray-700 shadow-sm hover:shadow-md transition-shadow">
                  🚀 AI-Powered Email Automation
                </span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold text-white leading-tight text-balance animate-fade-in-up animation-delay-200">
                Automate Your Gmail with{" "}
                <span className="bg-gradient-to-r from-gray-400 via-gray-300 to-gray-500 bg-clip-text text-transparent">
                  ASTRAFLOW
                </span>
              </h1>

              <p className="text-xl text-gray-400 leading-relaxed text-pretty animate-fade-in-up animation-delay-400">
                Analyze incoming emails, detect sentiment, and auto-reply intelligently — or upload CSVs to reach
                everyone instantly. Transform your inbox into a productivity powerhouse.
              </p>

              <div className="flex flex-wrap gap-4 animate-fade-in-up animation-delay-600">
                <a
                  href="#pricing"
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-gray-700 to-gray-600 text-white font-semibold hover:shadow-2xl hover:shadow-gray-700/50 hover:scale-105 transition-all duration-300 flex items-center gap-2 group hover:-translate-y-1"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </a>
                <button className="px-8 py-4 rounded-xl bg-gray-900 text-white font-semibold border-2 border-gray-700 hover:border-gray-500 hover:shadow-xl hover:shadow-gray-800/50 transition-all duration-300 flex items-center gap-2 hover:-translate-y-1">
                  <Mail className="w-5 h-5" />
                  Connect Gmail
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center gap-8 pt-4 animate-fade-in-up animation-delay-800">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-gray-500" />
                  <span className="text-sm text-gray-500 font-medium">Enterprise Security</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-gray-500" />
                  <span className="text-sm text-gray-500 font-medium">Lightning Fast</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-gray-500" />
                  <span className="text-sm text-gray-500 font-medium">10K+ Users</span>
                </div>
              </div>
            </div>

            {/* Right - Animated Flow Illustration */}
            <div className="relative h-[550px] animate-fade-in animation-delay-400">
              <div className="absolute inset-0 flex items-center justify-center">
                {/* Center AI Node */}
                <div className="absolute z-10 w-28 h-28 rounded-2xl bg-gradient-to-br from-gray-700 via-gray-600 to-gray-500 shadow-2xl shadow-gray-900/50 flex items-center justify-center animate-pulse-slow border-2 border-gray-600 hover:scale-110 transition-transform duration-500 cursor-pointer">
                  <Sparkles className="w-14 h-14 text-white animate-spin-slow" />
                </div>

                {/* Orbiting Feature Nodes */}
                <div className="absolute w-20 h-20 rounded-2xl bg-gray-900 shadow-xl shadow-gray-900/50 flex items-center justify-center top-0 left-1/2 -translate-x-1/2 animate-float border-2 border-gray-700 hover:border-gray-500 transition-all hover:scale-110 group cursor-pointer">
                  <Mail className="w-10 h-10 text-gray-400 group-hover:text-white group-hover:scale-110 transition-all" />
                </div>

                <div className="absolute w-20 h-20 rounded-2xl bg-gray-900 shadow-xl shadow-gray-900/50 flex items-center justify-center bottom-0 left-1/2 -translate-x-1/2 animate-float-delayed border-2 border-gray-700 hover:border-gray-500 transition-all hover:scale-110 group cursor-pointer">
                  <Upload className="w-10 h-10 text-gray-400 group-hover:text-white group-hover:scale-110 transition-all" />
                </div>

                <div className="absolute w-20 h-20 rounded-2xl bg-gray-900 shadow-xl shadow-gray-900/50 flex items-center justify-center left-0 top-1/2 -translate-y-1/2 animate-float-reverse border-2 border-gray-700 hover:border-gray-500 transition-all hover:scale-110 group cursor-pointer">
                  <BarChart3 className="w-10 h-10 text-gray-400 group-hover:text-white group-hover:scale-110 transition-all" />
                </div>

                <div className="absolute w-20 h-20 rounded-2xl bg-gray-900 shadow-xl shadow-gray-900/50 flex items-center justify-center right-0 top-1/2 -translate-y-1/2 animate-float-delayed-reverse border-2 border-gray-700 hover:border-gray-500 transition-all hover:scale-110 group cursor-pointer">
                  <Check className="w-10 h-10 text-gray-400 group-hover:text-white group-hover:scale-110 transition-all" />
                </div>

                {/* Connection Lines with Gradients */}
                <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
                  <line
                    x1="50%"
                    y1="50%"
                    x2="50%"
                    y2="12%"
                    stroke="url(#gradient1)"
                    strokeWidth="3"
                    strokeDasharray="8,8"
                    className="animate-dash"
                  />
                  <line
                    x1="50%"
                    y1="50%"
                    x2="50%"
                    y2="88%"
                    stroke="url(#gradient2)"
                    strokeWidth="3"
                    strokeDasharray="8,8"
                    className="animate-dash-reverse"
                  />
                  <line
                    x1="50%"
                    y1="50%"
                    x2="12%"
                    y2="50%"
                    stroke="url(#gradient3)"
                    strokeWidth="3"
                    strokeDasharray="8,8"
                    className="animate-dash"
                  />
                  <line
                    x1="50%"
                    y1="50%"
                    x2="88%"
                    y2="50%"
                    stroke="url(#gradient4)"
                    strokeWidth="3"
                    strokeDasharray="8,8"
                    className="animate-dash-reverse"
                  />
                  <defs>
                    <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#4b5563" />
                      <stop offset="100%" stopColor="#6b7280" />
                    </linearGradient>
                    <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#6b7280" />
                      <stop offset="100%" stopColor="#9ca3af" />
                    </linearGradient>
                    <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#374151" />
                      <stop offset="100%" stopColor="#6b7280" />
                    </linearGradient>
                    <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#4b5563" />
                      <stop offset="100%" stopColor="#9ca3af" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Pulsing Rings */}
                <div className="absolute w-40 h-40 rounded-full border-2 border-gray-800 animate-ping-slow opacity-20"></div>
                <div className="absolute w-56 h-56 rounded-full border-2 border-gray-800 animate-ping-slower opacity-10"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, value: "10K+", label: "Active Users" },
              { icon: Send, value: "1M+", label: "Emails Sent" },
              { icon: TrendingUp, value: "99.9%", label: "Uptime" },
              { icon: Globe, value: "50+", label: "Countries" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center animate-fade-in-up group cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-800 to-gray-700 mb-4 group-hover:scale-110 transition-transform duration-300">
                  <stat.icon className="w-8 h-8 text-gray-300" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 animate-fade-in-up">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 rounded-full bg-gray-800 text-gray-400 text-sm font-semibold border border-gray-700">
                Features
              </span>
            </div>
            <h2 className="text-5xl font-bold text-white mb-6">Powerful Automation</h2>
            <p className="text-xl text-gray-400 text-pretty max-w-2xl mx-auto">
              Everything you need to transform your email workflow into an intelligent system
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Sparkles,
                title: "AI Sentiment Detection",
                description: "Automatically analyze tone and respond accordingly with advanced NLP.",
                gradient: "from-gray-700 to-gray-600",
              },
              {
                icon: Mail,
                title: "Smart Auto-Reply",
                description: "Send intelligent replies instantly when emails match your criteria.",
                gradient: "from-gray-600 to-gray-500",
              },
              {
                icon: Upload,
                title: "Bulk Email from CSV",
                description: "Upload contact lists and send personalized emails at scale.",
                gradient: "from-gray-700 to-gray-500",
              },
              {
                icon: Shield,
                title: "Spam Detection",
                description: "Enter any text and instantly check if it looks like spam with AI analysis.",
                gradient: "from-gray-600 to-gray-700",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group p-8 rounded-3xl bg-gray-900 border-2 border-gray-800 hover:border-gray-600 hover:shadow-2xl hover:shadow-gray-900/50 transition-all duration-500 hover:-translate-y-3 animate-fade-in-up cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}
                >
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gray-300 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Additional Features Grid */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {[
              {
                icon: Lock,
                title: "Enterprise Security",
                description: "Bank-level encryption and OAuth 2.0 authentication",
              },
              {
                icon: Cpu,
                title: "AI-Powered Insights",
                description: "Machine learning algorithms optimize your workflow",
              },
              {
                icon: Clock,
                title: "24/7 Automation",
                description: "Your AI assistant never sleeps or takes breaks",
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group p-6 rounded-2xl bg-gradient-to-br from-gray-900 to-black border border-gray-800 hover:border-gray-700 transition-all duration-300 hover:-translate-y-1 animate-fade-in-up cursor-pointer"
                style={{ animationDelay: `${(index + 4) * 100}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center flex-shrink-0 group-hover:bg-gray-700 transition-colors">
                    <feature.icon className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-400">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="process" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 animate-fade-in-up">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 rounded-full bg-gray-800 text-gray-400 text-sm font-semibold border border-gray-700">
                Process
              </span>
            </div>
            <h2 className="text-5xl font-bold text-white mb-6">How It Works</h2>
            <p className="text-xl text-gray-400 text-pretty max-w-2xl mx-auto">
              Get started in three simple steps and automate your inbox today
            </p>
          </div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gray-800 to-transparent -translate-y-1/2" />

            <div className="grid md:grid-cols-3 gap-8 relative">
              {[
                {
                  step: "01",
                  title: "Connect Gmail Securely",
                  description:
                    "Authenticate with Google OAuth in seconds. Your data stays private and secure with enterprise-grade encryption.",
                  icon: Shield,
                },
                {
                  step: "02",
                  title: "Choose Your Rules",
                  description:
                    "Set up automation rules, sentiment triggers, and custom responses tailored to your workflow.",
                  icon: Zap,
                },
                {
                  step: "03",
                  title: "Let AI Manage",
                  description:
                    "Sit back while AI handles your inbox intelligently, learning from your preferences over time.",
                  icon: Clock,
                },
              ].map((item, index) => (
                <div key={index} className="relative animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
                  <div className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 border-2 border-gray-800 hover:border-gray-600 hover:shadow-2xl hover:shadow-gray-900/50 transition-all duration-500 hover:-translate-y-2 group cursor-pointer">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gray-700 to-gray-600 flex items-center justify-center text-white font-bold text-2xl mb-6 mx-auto shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                      {item.step}
                    </div>
                    <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center mx-auto mb-4 group-hover:bg-gray-700 transition-colors duration-500">
                      <item.icon className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors duration-500" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3 text-center">{item.title}</h3>
                    <p className="text-gray-400 text-center leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 to-black">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 animate-fade-in-up">
            <div className="inline-block mb-4">
              <span className="px-4 py-2 rounded-full bg-gray-800 text-gray-400 text-sm font-semibold border border-gray-700">
                Testimonials
              </span>
            </div>
            <h2 className="text-5xl font-bold text-white mb-6">Loved by Teams Worldwide</h2>
            <p className="text-xl text-gray-400 text-pretty max-w-2xl mx-auto">
              See how we're helping professionals save time and boost productivity
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {[
              {
                quote:
                  "Saved 5+ hours of manual reply work every day. This tool is a game-changer for our customer support team.",
                author: "Sarah Chen",
                role: "Marketing Manager",
                company: "TechCorp",
                avatar: "👩‍💼",
                rating: 5,
              },
              {
                quote:
                  "Perfect for freelancers and small teams managing client emails. The AI sentiment detection is incredibly accurate.",
                author: "Michael Rodriguez",
                role: "Freelance Designer",
                company: "Independent",
                avatar: "👨‍💻",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-900 rounded-3xl p-10 shadow-lg hover:shadow-2xl hover:shadow-gray-900/50 transition-all duration-500 border-2 border-gray-800 hover:border-gray-600 hover:-translate-y-2 animate-fade-in-up group cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-gray-600 text-gray-600 group-hover:fill-gray-500 group-hover:text-gray-500 transition-colors"
                    />
                  ))}
                </div>
                <div className="text-6xl mb-6 text-gray-700 group-hover:text-gray-500 transition-colors">"</div>
                <p className="text-lg text-gray-300 mb-8 leading-relaxed font-medium">{testimonial.quote}</p>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-gray-700 to-gray-600 flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg">{testimonial.author}</div>
                    <div className="text-sm text-gray-400">{testimonial.role}</div>
                    <div className="text-xs text-gray-500">{testimonial.company}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Additional Testimonial Row */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "The bulk email feature saved us weeks of work!",
                author: "Alex Kim",
                role: "Sales Director",
                avatar: "👨‍💼",
              },
              {
                quote: "Best investment for our startup. Highly recommend!",
                author: "Emma Watson",
                role: "CEO",
                avatar: "👩‍💼",
              },
              {
                quote: "Customer support is amazing. 5 stars all around!",
                author: "James Lee",
                role: "Product Manager",
                avatar: "👨‍💻",
              },
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-6 border border-gray-800 hover:border-gray-700 transition-all duration-300 hover:-translate-y-1 animate-fade-in-up cursor-pointer"
                style={{ animationDelay: `${(index + 2) * 100}ms` }}
              >
                <p className="text-sm text-gray-300 mb-4 leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-700 to-gray-600 flex items-center justify-center text-lg">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{testimonial.author}</div>
                    <div className="text-xs text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing / CTA Section */}
      <section
        id="pricing"
        className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-gray-700 rounded-full mix-blend-lighten filter blur-3xl opacity-10 animate-blob"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gray-600 rounded-full mix-blend-lighten filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10 animate-fade-in-up">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 rounded-full bg-gray-800 text-gray-400 text-sm font-semibold border border-gray-700">
              Pricing
            </span>
          </div>

          <h2 className="text-5xl lg:text-6xl font-bold mb-6 text-balance">Start Automating Today</h2>

          <p className="text-xl text-gray-400 mb-12 text-pretty max-w-2xl mx-auto">
            Join thousands of professionals who trust ASTRAFLOW to manage their inbox intelligently
          </p>

          {/* Pricing Card */}
          <div className="max-w-md mx-auto mb-12 bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 border-2 border-gray-700 hover:border-gray-600 transition-all duration-300 hover:shadow-2xl hover:shadow-gray-900/50">
            <div className="text-center mb-6">
              <div className="text-5xl font-bold text-white mb-2">Free</div>
              <div className="text-gray-400">14-day trial included</div>
            </div>

            <div className="space-y-4 mb-8">
              {[
                "1,000 free tokens/month",
                "AI sentiment detection",
                "Smart auto-reply",
                "Bulk CSV uploads",
                "Real-time dashboard",
                "24/7 email support",
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-gray-500 flex-shrink-0" />
                  <span className="text-gray-300">{feature}</span>
                </div>
              ))}
            </div>

            <div className="text-sm text-gray-500 text-center">No credit card required • Cancel anytime</div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <button className="px-10 py-5 rounded-xl bg-white text-black font-bold hover:shadow-2xl hover:shadow-white/20 hover:scale-105 transition-all duration-300 flex items-center gap-3 text-lg hover:-translate-y-1 group">
              <Mail className="w-6 h-6 group-hover:rotate-12 transition-transform" />
              Login with Google
            </button>
            <button className="px-10 py-5 rounded-xl bg-transparent text-white font-bold border-2 border-gray-600 hover:bg-gray-800 hover:border-gray-500 transition-all duration-300 text-lg hover:-translate-y-1">
              View on GitHub
            </button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5" />
              <span>Free 14-day trial</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-5 h-5" />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-black text-gray-500 border-t border-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gray-700 to-gray-600 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold text-white">ASTRAFLOW</span>
              </div>
              <p className="text-sm text-gray-600 mb-4">Automate your email workflow with intelligent AI.</p>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-9 h-9 rounded-lg bg-gray-900 flex items-center justify-center hover:bg-gray-800 transition-colors"
                >
                  <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-lg bg-gray-900 flex items-center justify-center hover:bg-gray-800 transition-colors"
                >
                  <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                </a>
                <a
                  href="#"
                  className="w-9 h-9 rounded-lg bg-gray-900 flex items-center justify-center hover:bg-gray-800 transition-colors"
                >
                  <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Product Links */}
            <div>
              <h4 className="font-semibold text-white mb-3">Product</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#features" className="hover:text-white transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#process" className="hover:text-white transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    API Reference
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Changelog
                  </a>
                </li>
              </ul>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="font-semibold text-white mb-3">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Press Kit
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="font-semibold text-white mb-3">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Security
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Cookie Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    GDPR
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-gray-900 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>© 2025 ASTRAFLOW. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-white transition-colors">
                Status
              </a>
              <span className="text-gray-700">•</span>
              <a href="#" className="hover:text-white transition-colors">
                Support
              </a>
              <span className="text-gray-700">•</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-green-500">All systems operational</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating AI Chatbot Widget */}
      <div className="fixed bottom-8 right-8 z-50">
        {chatOpen ? (
          <div className="bg-gray-900 rounded-3xl shadow-2xl w-96 h-[500px] flex flex-col overflow-hidden animate-scale-in border-2 border-gray-800">
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-gray-800 to-gray-700 p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-900/50 flex items-center justify-center relative">
                  <MessageCircle className="w-6 h-6 text-white" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-gray-800"></div>
                </div>
                <div>
                  <span className="font-bold text-white block">AI Assistant</span>
                  <span className="text-xs text-gray-400">Online • Typically replies instantly</span>
                </div>
              </div>
              <button
                onClick={() => setChatOpen(false)}
                className="text-white hover:bg-white/10 rounded-xl p-2 transition-all hover:rotate-90 duration-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 p-6 overflow-y-auto bg-black space-y-4">
              {chatMessages.map((message, index) => (
                <div
                  key={index}
                  className={`${
                    message.type === "bot"
                      ? "bg-gray-900 rounded-2xl p-4 shadow-sm border border-gray-800 animate-fade-in"
                      : "bg-gradient-to-r from-gray-700 to-gray-600 rounded-2xl p-4 shadow-sm ml-auto max-w-[80%] animate-fade-in"
                  }`}
                >
                  <p className="text-sm text-gray-300">{message.text}</p>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-gray-800 bg-gray-900">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-800 bg-black text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-gray-700 focus:border-transparent transition-all"
                />
                <button
                  onClick={handleSendMessage}
                  className="px-4 py-3 rounded-xl bg-gradient-to-r from-gray-700 to-gray-600 text-white hover:shadow-lg transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={!chatInput.trim()}
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-2 text-xs text-gray-600 text-center">Powered by ASTRAFLOW AI</div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setChatOpen(true)}
            className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-700 to-gray-600 shadow-2xl flex items-center justify-center hover:scale-110 transition-all duration-300 animate-bounce-slow border-2 border-gray-800 group relative"
          >
            <MessageCircle className="w-8 h-8 text-white group-hover:rotate-12 transition-transform" />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-black animate-pulse"></div>
          </button>
        )}
      </div>

      {/* Complete Styles & Animations */}
      <style jsx>{`
        /* Keyframe Animations */
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
          }
          33% {
            transform: translateY(-25px) translateX(10px);
          }
          66% {
            transform: translateY(-15px) translateX(-10px);
          }
        }

        @keyframes float-delayed {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
          }
          33% {
            transform: translateY(-20px) translateX(-10px);
          }
          66% {
            transform: translateY(-30px) translateX(10px);
          }
        }

        @keyframes float-reverse {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
          }
          33% {
            transform: translateY(25px) translateX(-10px);
          }
          66% {
            transform: translateY(15px) translateX(10px);
          }
        }

        @keyframes float-delayed-reverse {
          0%,
          100% {
            transform: translateY(0px) translateX(0px);
          }
          33% {
            transform: translateY(20px) translateX(10px);
          }
          66% {
            transform: translateY(30px) translateX(-10px);
          }
        }

        @keyframes dash {
          to {
            stroke-dashoffset: -30;
          }
        }

        @keyframes dash-reverse {
          to {
            stroke-dashoffset: 30;
          }
        }

        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(20px, -50px) scale(1.1);
          }
          50% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          75% {
            transform: translate(50px, 50px) scale(1.05);
          }
        }

        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes pulse-slow {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes ping-slow {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          75%,
          100% {
            transform: scale(2);
            opacity: 0;
          }
        }

        @keyframes ping-slower {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          75%,
          100% {
            transform: scale(2.5);
            opacity: 0;
          }
        }

        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        /* Animation Classes */
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-delayed {
          animation: float-delayed 6s ease-in-out infinite 2s;
        }

        .animate-float-reverse {
          animation: float-reverse 6s ease-in-out infinite 1s;
        }

        .animate-float-delayed-reverse {
          animation: float-delayed-reverse 6s ease-in-out infinite 3s;
        }

        .animate-dash {
          animation: dash 2s linear infinite;
        }

        .animate-dash-reverse {
          animation: dash-reverse 2s linear infinite;
        }

        .animate-blob {
          animation: blob 10s infinite;
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }

        .animate-scale-in {
          animation: scale-in 0.3s ease-out forwards;
        }

        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }

        .animate-ping-slow {
          animation: ping-slow 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        .animate-ping-slower {
          animation: ping-slower 4s cubic-bezier(0, 0, 0.2, 1) infinite;
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        /* Animation Delay Utilities */
        .animation-delay-200 {
          animation-delay: 200ms;
        }

        .animation-delay-400 {
          animation-delay: 400ms;
        }

        .animation-delay-600 {
          animation-delay: 600ms;
        }

        .animation-delay-800 {
          animation-delay: 800ms;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        /* Smooth Scrolling */
        html {
          scroll-behavior: smooth;
        }

        /* Custom Scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #000;
        }

        ::-webkit-scrollbar-thumb {
          background: #374151;
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #4b5563;
        }
      `}</style>
    </div>
  )
}
