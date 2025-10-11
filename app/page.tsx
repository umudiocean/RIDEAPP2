'use client'

import { useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { 
  MapPin, Shield, DollarSign, Wallet, CheckCircle2, 
  Globe, Clock, Smartphone, ChevronDown, Menu, X,
  Apple, Play, Chrome, ArrowRight, ExternalLink, Twitter, Send
} from 'lucide-react'
import { useAccount, useDisconnect, useSwitchChain } from 'wagmi'
import { useWeb3Modal } from '@web3modal/wagmi/react'
import { Providers } from './providers'
import { BSC_MAINNET_CHAIN_ID } from './config/web3'

// Animated Orb Background Component
function AnimatedOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute top-20 left-10 w-96 h-96 rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, #62CBC1 0%, transparent 70%)',
        }}
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-[500px] h-[500px] rounded-full opacity-20"
        style={{
          background: 'radial-gradient(circle, #DBC658 0%, transparent 70%)',
        }}
        animate={{
          x: [0, -80, 0],
          y: [0, 60, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-64 h-64 rounded-full opacity-10"
        style={{
          background: 'radial-gradient(circle, #62CBC1 0%, transparent 70%)',
        }}
        animate={{
          x: [0, -60, 0],
          y: [0, 80, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  )
}

// Header Component
function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { address, isConnected, chain } = useAccount()
  const { open } = useWeb3Modal()
  const { disconnect } = useDisconnect()
  const { switchChain } = useSwitchChain()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleWalletClick = () => {
    if (isConnected) {
      disconnect()
    } else {
      open()
    }
  }

  const isWrongNetwork = isConnected && chain?.id !== BSC_MAINNET_CHAIN_ID

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-blur border-b border-white/5' : ''
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full gradient-primary" />
          <span className="text-2xl font-bold">RIDE</span>
          <span className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-full text-xs text-text-secondary border border-white/10">
            <MapPin className="w-3 h-3" />
            Austin, TX
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <a href="#about" className="text-sm text-text-secondary hover:text-primary transition-colors">About</a>
          <a href="#how-it-works" className="text-sm text-text-secondary hover:text-primary transition-colors">How It Works</a>
          <a href="#ride-coin" className="text-sm text-text-secondary hover:text-primary transition-colors">RIDE Coin</a>
          <a href="#roadmap" className="text-sm text-text-secondary hover:text-primary transition-colors">Roadmap</a>
          <a href="#faq" className="text-sm text-text-secondary hover:text-primary transition-colors">FAQ</a>
        </div>

        {/* CTA Buttons */}
        <div className="flex items-center gap-3">
          {isWrongNetwork && (
            <button
              onClick={() => switchChain({ chainId: BSC_MAINNET_CHAIN_ID })}
              className="hidden md:flex items-center gap-2 px-4 py-2 bg-red-500/20 text-red-400 rounded-xl text-sm font-medium hover:bg-red-500/30 transition-colors border border-red-500/30"
            >
              Switch to BSC
            </button>
          )}
          
          <button
            onClick={handleWalletClick}
            className="hidden md:flex items-center gap-2 px-4 py-2 gradient-primary rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            <Wallet className="w-4 h-4" />
            {isConnected ? `${address?.slice(0, 6)}...${address?.slice(-4)}` : 'Connect Wallet'}
          </button>

          <a
            href="#get-app"
            className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-white/5 rounded-xl text-sm font-semibold hover:bg-white/10 transition-colors border border-white/10"
          >
            Get the App
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden glass-blur border-t border-white/5"
        >
          <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-4">
            <a href="#about" className="text-text-secondary hover:text-primary transition-colors">About</a>
            <a href="#how-it-works" className="text-text-secondary hover:text-primary transition-colors">How It Works</a>
            <a href="#ride-coin" className="text-text-secondary hover:text-primary transition-colors">RIDE Coin</a>
            <a href="#roadmap" className="text-text-secondary hover:text-primary transition-colors">Roadmap</a>
            <a href="#faq" className="text-text-secondary hover:text-primary transition-colors">FAQ</a>
            
            <button
              onClick={handleWalletClick}
              className="flex items-center justify-center gap-2 px-4 py-3 gradient-primary rounded-xl font-semibold"
            >
              <Wallet className="w-4 h-4" />
              {isConnected ? `${address?.slice(0, 6)}...${address?.slice(-4)}` : 'Connect Wallet'}
            </button>
          </div>
        </motion.div>
      )}
    </motion.header>
  )
}

// Hero Section
function HeroSection() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <AnimatedOrbs />

      <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <motion.h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            The Uber experience,
            <span className="gradient-text"> reimagined with crypto.</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-text-secondary max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            RIDE is an Austin, Texas-based Web3 ride-sharing platform. Seamless driver-rider matching, 
            real-time routing, and secure payments—powered exclusively by RIDE Coin.
          </motion.p>

          {/* Stats */}
          <motion.div
            className="flex flex-wrap gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              <div>
                <div className="text-2xl font-bold">0.5s</div>
                <div className="text-xs text-text-secondary">Match Response</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              <div>
                <div className="text-2xl font-bold">100%</div>
                <div className="text-xs text-text-secondary">Escrow Secured</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              <div>
                <div className="text-2xl font-bold">BSC</div>
                <div className="text-xs text-text-secondary">Network</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="flex items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <button className="flex items-center gap-2 px-8 py-4 gradient-primary rounded-xl font-semibold text-lg hover:opacity-90 transition-opacity shadow-glow">
              Get Started
              <ArrowRight className="w-5 h-5" />
            </button>
            <a
              href="#how-it-works"
              className="flex items-center gap-2 text-text-secondary hover:text-primary transition-colors"
            >
              Learn More
              <ChevronDown className="w-5 h-5" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Content - Phone Mockup */}
        <motion.div
          style={{ y }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative"
        >
          <div className="relative w-full max-w-sm mx-auto">
            {/* Phone Frame */}
            <div className="relative bg-surface rounded-3xl p-4 shadow-card border border-white/10">
              <div className="aspect-[9/19] bg-background rounded-2xl overflow-hidden">
                {/* Map Mock */}
                <div className="relative w-full h-full bg-gradient-to-br from-surface via-background to-surface">
                  <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-pulse" />
                    <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-secondary rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
                    <div className="absolute bottom-1/4 left-1/2 w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
                  </div>

                  {/* Bottom Sheet */}
                  <div className="absolute bottom-0 left-0 right-0 glass-blur rounded-t-3xl p-6 border-t border-white/10">
                    <div className="flex items-center gap-2 mb-4">
                      <MapPin className="w-5 h-5 text-primary" />
                      <div className="flex-1">
                        <div className="text-xs text-text-secondary">Pick up location</div>
                        <div className="font-semibold">Downtown Austin</div>
                      </div>
                    </div>

                    {/* Ride Options */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-primary/50">
                        <div>
                          <div className="font-semibold">Standard</div>
                          <div className="text-xs text-text-secondary">2 min away</div>
                        </div>
                        <div className="font-bold text-primary">12 RIDE</div>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10 opacity-50">
                        <div>
                          <div className="font-semibold">XL</div>
                          <div className="text-xs text-text-secondary">5 min away</div>
                        </div>
                        <div className="font-bold">18 RIDE</div>
                      </div>
                    </div>

                    {/* Pay Button */}
                    <button className="w-full py-3 gradient-primary rounded-xl font-semibold opacity-50 cursor-not-allowed">
                      Pay with RIDE
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              className="absolute -top-4 -right-4 p-3 glass-blur rounded-xl border border-white/10 shadow-lg"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <Shield className="w-6 h-6 text-primary" />
            </motion.div>

            <motion.div
              className="absolute -bottom-4 -left-4 p-3 glass-blur rounded-xl border border-white/10 shadow-lg"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            >
              <Wallet className="w-6 h-6 text-secondary" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Features Section
function FeaturesSection() {
  const features = [
    {
      icon: MapPin,
      title: 'Austin, TX Origin',
      description: 'Born in the heart of Texas innovation, with a vision for global scale and community-driven growth.',
    },
    {
      icon: DollarSign,
      title: 'RIDE Coin Only',
      description: 'All payments exclusively in RIDE tokens. Locked in escrow smart contracts for complete transparency.',
    },
    {
      icon: Shield,
      title: 'Secure Escrow',
      description: 'Upon completion, funds are distributed: driver receives payment, commission goes to treasury. Zero trust issues.',
    },
  ]

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Built Different, <span className="gradient-text">Built for the Future</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Combining the familiarity of traditional ride-sharing with the security and transparency of blockchain technology.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8, borderColor: 'rgba(98, 203, 193, 0.5)' }}
              className="p-8 bg-surface rounded-2xl border border-white/10 hover:shadow-glow transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-6">
                <feature.icon className="w-7 h-7 text-background" />
              </div>
              <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
              <p className="text-text-secondary leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// How It Works Section
function HowItWorksSection() {
  const steps = [
    {
      number: '01',
      title: 'Request & Connect',
      description: 'Rider selects pickup/destination, views fare estimate, and connects their wallet.',
    },
    {
      number: '02',
      title: 'Escrow Lock',
      description: 'Fare + commission locked in escrow smart contract. Driver accepts and begins pickup.',
    },
    {
      number: '03',
      title: 'Complete & Release',
      description: 'After ride completion, dual confirmation (driver + rider) or oracle proof releases payment.',
    },
    {
      number: '04',
      title: 'Rate & Earn',
      description: 'Both parties rate each other. Loyalty RIDE rewards distributed for quality rides.',
    },
  ]

  return (
    <section id="how-it-works" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            How <span className="gradient-text">RIDE</span> Works
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            A seamless four-step process from request to reward, powered by smart contracts and blockchain transparency.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative"
            >
              <div className="p-8 bg-surface rounded-2xl border border-white/10 h-full hover:border-primary/30 transition-colors">
                <div className="text-6xl font-bold gradient-text mb-6 opacity-50">{step.number}</div>
                <h3 className="text-xl font-bold mb-4">{step.title}</h3>
                <p className="text-text-secondary leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// RIDE Coin Section
function RideCoinSection() {
  const useCases = [
    {
      icon: DollarSign,
      title: 'Ride Payments',
      description: 'All trips paid exclusively in RIDE tokens. Coming soon: fiat-to-RIDE on-ramp for seamless onboarding.',
    },
    {
      icon: Shield,
      title: 'Deposits & Refunds',
      description: 'On-chain transparent rules for disputes. Automatic refunds processed via smart contract logic.',
    },
    {
      icon: Globe,
      title: 'Global Expansion',
      description: 'Low-fee network support and multi-wallet compatibility. RIDE everywhere, from Austin to the world.',
    },
  ]

  return (
    <section id="ride-coin" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">RIDE Coin</span> Use Cases
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            More than just a payment token—RIDE is the fuel that powers the entire ecosystem.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="p-8 bg-surface rounded-2xl border border-white/10 hover:shadow-glow transition-all"
            >
              <useCase.icon className="w-12 h-12 text-primary mb-6" />
              <h3 className="text-2xl font-bold mb-4">{useCase.title}</h3>
              <p className="text-text-secondary leading-relaxed">{useCase.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl border border-primary/20"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">Get RIDE Tokens</h3>
              <p className="text-text-secondary">Trade on BSC DEXs or use our upcoming on-ramp service.</p>
            </div>
            <button className="flex items-center gap-2 px-8 py-4 gradient-primary rounded-xl font-semibold whitespace-nowrap hover:opacity-90 transition-opacity">
              Buy RIDE
              <ExternalLink className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Roadmap Section
function RoadmapSection() {
  const roadmapItems = [
    {
      quarter: 'Q4 2025',
      title: 'Foundation',
      items: [
        'MVP Web Launch (this page)',
        'Closed Beta Registrations',
        'Escrow Contract (BSC Testnet)',
        'Wallet Connect Integration',
      ],
    },
    {
      quarter: 'Q1 2026',
      title: 'Mobile Beta',
      items: [
        'iOS/Android Closed Beta',
        'Fiat-to-RIDE On-Ramp',
        'Dispute Center + Fraud Prevention',
        'Smart Contract Audit',
      ],
    },
    {
      quarter: 'Q2 2026',
      title: 'Scale',
      items: [
        'Oracle Auto-Completion',
        '3+ Pilot Cities',
        'Loyalty Rewards Program',
        'Driver Incentive System',
      ],
    },
    {
      quarter: 'Q3 2026',
      title: 'Launch',
      items: [
        'Enterprise Fleet Partnerships',
        'Insurance & Compliance',
        'Public Launch',
        'Global Expansion Roadmap',
      ],
    },
  ]

  return (
    <section id="roadmap" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="gradient-text">Roadmap</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            From MVP to global launch—here&apos;s how we&apos;re building the future of ride-sharing.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {roadmapItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="p-8 bg-surface rounded-2xl border border-white/10 hover:border-primary/30 transition-colors"
            >
              <div className="text-sm font-semibold gradient-text mb-2">{item.quarter}</div>
              <h3 className="text-2xl font-bold mb-6">{item.title}</h3>
              <ul className="space-y-3">
                {item.items.map((subItem, subIndex) => (
                  <li key={subIndex} className="flex items-start gap-2 text-text-secondary text-sm">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>{subItem}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// FAQ Section
function FAQSection() {
  const faqs = [
    {
      question: 'Is this like Uber?',
      answer: 'The UX is similar for familiarity, but the design and infrastructure are entirely original. Payments are exclusively in RIDE tokens with smart contract escrow security.',
    },
    {
      question: 'How do I get RIDE Coins?',
      answer: 'Currently available on BSC DEXs like PancakeSwap. Soon, we\'ll launch a fiat on-ramp for credit card or bank transfer purchases.',
    },
    {
      question: 'When will iOS/Android apps launch?',
      answer: 'Closed beta begins Q1 2026 after MVP validation. We\'re prioritizing rapid iteration based on early user feedback.',
    },
    {
      question: 'What about disputes?',
      answer: 'Our smart contracts include built-in dispute resolution. A combination of dual confirmation and oracle verification ensures fair outcomes.',
    },
    {
      question: 'Why BSC instead of Ethereum?',
      answer: 'BSC offers lower transaction fees and faster confirmation times, making it ideal for frequent micro-transactions like ride payments.',
    },
  ]

  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="relative py-32 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-xl text-text-secondary">
            Everything you need to know about RIDE.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="bg-surface rounded-2xl border border-white/10 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <h3 className="text-lg font-semibold pr-4">{faq.question}</h3>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="w-5 h-5 text-primary flex-shrink-0" />
                </motion.div>
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? 'auto' : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-6 text-text-secondary leading-relaxed">{faq.answer}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Get App Section
function GetAppSection() {
  const [formData, setFormData] = useState({ name: '', email: '', wallet: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitted(true)
        setFormData({ name: '', email: '', wallet: '' })
      }
    } catch (error) {
      console.error('Subscription error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="get-app" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get the <span className="gradient-text">App</span>
          </h2>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Join the closed beta and be among the first to experience the future of ride-sharing.
          </p>
        </motion.div>

        {/* Platform Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 bg-surface rounded-2xl border border-white/10 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
              <Apple className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">iOS</h3>
            <p className="text-text-secondary text-sm mb-4">Coming Soon</p>
            <button className="px-6 py-2 bg-white/5 rounded-xl text-sm font-medium opacity-50 cursor-not-allowed">
              TestFlight Beta
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="p-8 bg-surface rounded-2xl border border-white/10 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
              <Play className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Android</h3>
            <p className="text-text-secondary text-sm mb-4">Coming Soon</p>
            <button className="px-6 py-2 bg-white/5 rounded-xl text-sm font-medium opacity-50 cursor-not-allowed">
              Beta APK
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="p-8 bg-surface rounded-2xl border border-primary/30 text-center"
          >
            <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-6">
              <Chrome className="w-8 h-8 text-background" />
            </div>
            <h3 className="text-xl font-bold mb-2">Web Wallet</h3>
            <p className="text-text-secondary text-sm mb-4">Available Now</p>
            <button className="px-6 py-2 gradient-primary rounded-xl text-sm font-semibold hover:opacity-90 transition-opacity">
              MetaMask / Trust
            </button>
          </motion.div>
        </div>

        {/* Beta Registration Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto p-8 bg-surface rounded-2xl border border-white/10"
        >
          <h3 className="text-2xl font-bold mb-2 text-center">Join Closed Beta</h3>
          <p className="text-text-secondary text-center mb-8">
            Be notified when we launch in your city.
          </p>

          {submitted ? (
            <div className="text-center py-8">
              <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
              <h4 className="text-xl font-bold mb-2">You&apos;re on the list!</h4>
              <p className="text-text-secondary">We&apos;ll notify you when beta access opens.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full px-4 py-3 bg-background border border-white/10 rounded-xl focus:border-primary focus:outline-none transition-colors"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full px-4 py-3 bg-background border border-white/10 rounded-xl focus:border-primary focus:outline-none transition-colors"
              />
              <input
                type="text"
                placeholder="Wallet Address (optional)"
                value={formData.wallet}
                onChange={(e) => setFormData({ ...formData, wallet: e.target.value })}
                className="w-full px-4 py-3 bg-background border border-white/10 rounded-xl focus:border-primary focus:outline-none transition-colors"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 gradient-primary rounded-xl font-semibold hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Submitting...' : 'Request Beta Access'}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}

// Footer
function Footer() {
  return (
    <footer className="relative py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center gap-8">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full gradient-primary" />
            <div>
              <div className="text-xl font-bold">RIDE</div>
              <div className="text-sm text-text-secondary">Austin, Texas</div>
            </div>
          </div>

          {/* Social Media */}
          <div className="flex items-center gap-4">
            <a 
              href="https://x.com/RideApp128700" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-primary/50 transition-all group"
            >
              <Twitter className="w-5 h-5 text-text-secondary group-hover:text-primary transition-colors" />
            </a>
            <a 
              href="https://t.me/crypto_ride" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-primary/50 transition-all group"
            >
              <Send className="w-5 h-5 text-text-secondary group-hover:text-primary transition-colors" />
            </a>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-text-secondary">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>

          {/* Copyright */}
          <div className="text-sm text-text-secondary">
            © 2025 RIDE Labs. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}

// Main Page Component
function PageContent() {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <RideCoinSection />
        <RoadmapSection />
        <FAQSection />
        <GetAppSection />
      </main>
      <Footer />
    </div>
  )
}

export default function Home() {
  return (
    <Providers>
      <PageContent />
    </Providers>
  )
}

