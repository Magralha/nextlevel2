
import React from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BarChart3,
  Bot,
  Building2,
  ChartColumn,
  CheckCircle2,
  CircleHelp,
  CircleDashed,
  Cpu,
  CreditCard,
  Factory,
  Funnel,
  Landmark,
  MapPinned,
  MessageCircleMore,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Truck,
  Tv,
  UtensilsCrossed,
  Wallet,
  Zap,
} from 'lucide-react'

const particles = Array.from({ length: 28 }).map((_, i) => ({
  id: i,
  left: `${(i * 13) % 100}%`,
  top: `${(i * 19) % 100}%`,
  delay: (i % 7) * 0.6,
  size: (i % 3) + 2,
}))

const cases = [
  {
    title: 'iFood & Dark Kitchens',
    text: 'Dark kitchens se tornam concorrentes diretos de operações tradicionais sem que elas percebam.',
    icon: UtensilsCrossed,
  },
  {
    title: 'Uber',
    text: 'A maior empresa de transporte do mundo não possui um único carro próprio.',
    icon: Truck,
  },
  {
    title: 'Cyrela & Palmeiras',
    text: 'Dados e parceria estratégica para vender apartamentos próximos ao Allianz Parque.',
    icon: Building2,
  },
  {
    title: 'Mercado Livre',
    text: 'Praticamente virou uma empresa de logística, dominando a cadeia de entrega de ponta a ponta.',
    icon: ChartColumn,
  },
  {
    title: 'Kodak',
    text: 'Ficou tão focada na qualidade do produto atual que não acompanhou a inovação e perdeu o mercado.',
    icon: CircleDashed,
  },
  {
    title: 'Netflix & Spotify',
    text: 'Mudaram o consumo de mídia, substituindo DVDs e CDs físicos por streaming.',
    icon: Tv,
  },
]

const chatFlow = [
  {
    side: 'bot',
    type: 'text',
    label: 'NexLevel',
    content: 'Olá. Antes de recomendar qualquer ação, eu preciso entender o momento real do seu negócio.',
  },
  {
    side: 'bot',
    type: 'question',
    label: 'Pergunta 01',
    content: 'Hoje você consegue separar com clareza o dinheiro da empresa do seu dinheiro pessoal?',
    options: ['Sim, tudo separado', 'Mais ou menos', 'Não, fica tudo junto'],
  },
  {
    side: 'user',
    type: 'answer',
    label: 'Resposta',
    content: 'Mais ou menos',
  },
  {
    side: 'bot',
    type: 'question',
    label: 'Pergunta 02',
    content: 'Quando o mês aperta, você já precisou usar crédito ou cartão para cobrir operação?',
    options: ['Nunca', 'Às vezes', 'Com frequência'],
  },
  {
    side: 'user',
    type: 'answer',
    label: 'Resposta',
    content: 'Às vezes',
  },
]

const missions = [
  {
    order: '1',
    title: 'Separar finanças PF e PJ',
    deadline: 'Próximos 7 dias',
    why: 'Risco alto de falência por sangramento oculto.',
    how: [
      'Abrir conta digital PJ.',
      'Cortar cartões pessoais da empresa.',
      'Definir dia fixo de pró-labore.',
    ],
  },
  {
    order: '2',
    title: 'Implantar rotina de Follow-up',
    deadline: 'Até 15 dias',
    why: 'O dinheiro fica na mesa por falta de acompanhamento.',
    how: [
      'Contratar CRM simples.',
      'Criar régua de contato Dia 1, Dia 3, Dia 7.',
    ],
  },
]

const ecosystemCards = [
  {
    match: '98% Match',
    eyebrow: 'Prioridade alta',
    title: 'CRM & Inteligência de Funil',
    text: 'Seu topo de funil é bom, mas você perde vendas por falta de follow-up.',
    cta: 'Recupere 30% das vendas perdidas',
    icon: BarChart3,
  },
  {
    match: '92% Match',
    eyebrow: 'Automação',
    title: 'Agente de IA',
    text: 'A empresa depende de você para tarefas simples. A IA automatiza o operacional.',
    cta: 'Libere 15h da sua semana',
    icon: Zap,
  },
  {
    match: '85% Match',
    eyebrow: 'Escala de atendimento',
    title: 'Bot Integrado de WhatsApp',
    text: 'Atendimento lento gera atrito. Tenha um SAC 24/7 integrado ao seu caixa.',
    cta: 'Zere o tempo de resposta',
    icon: MessageCircleMore,
  },
]

function AnimatedNumber({ value, suffix = '' }) {
  return (
    <motion.span
      initial={{ opacity: 0.5, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      {value}{suffix}
    </motion.span>
  )
}

function ParticleField() {
  return (
    <div className="particle-field" aria-hidden="true">
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="particle"
          style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
          animate={{ y: [0, -18, 0], opacity: [0.15, 0.45, 0.15] }}
          transition={{ duration: 4 + (p.id % 5), repeat: Infinity, delay: p.delay }}
        />
      ))}
    </div>
  )
}

function SectionTitle({ pretitle, title, highlight, subtitle, light = false }) {
  return (
    <div className={`section-title ${light ? 'light' : ''}`}>
      {pretitle ? <div className="pretitle">{pretitle}</div> : null}
      <h2>
        {title} {highlight ? <span>{highlight}</span> : null}
      </h2>
      {subtitle ? <p>{subtitle}</p> : null}
    </div>
  )
}

function CaseCard({ item, index }) {
  const Icon = item.icon
  return (
    <motion.div
      className="case-card"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="case-icon">
        <Icon size={26} />
      </div>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
    </motion.div>
  )
}

function ChatBubble({ item, index }) {
  return (
    <motion.div
      className={`chat-row ${item.side}`}
      initial={{ opacity: 0, x: item.side === 'bot' ? -20 : 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      viewport={{ once: true, amount: 0.3 }}
    >
      <div className={`chat-bubble ${item.side}`}>
        <div className="chat-label">{item.label}</div>
        <div className="chat-content">{item.content}</div>
        {item.options ? (
          <div className="chat-options">
            {item.options.map((option) => (
              <span key={option}>{option}</span>
            ))}
          </div>
        ) : null}
      </div>
    </motion.div>
  )
}

function BarComposition() {
  return (
    <div className="bar-card">
      <div className="bar-header-row">
        <div>
          <h4>Composição do Preço vs Benchmark</h4>
          <p>Compare sua estrutura com o modelo ideal de lucro.</p>
        </div>
        <div className="mini-kpi-box">
          <small>Markup ideal sugerido</small>
          <strong>2.5x</strong>
        </div>
      </div>

      <div className="bar-labels">
        <span>Sua operação real</span>
      </div>

      <div className="price-bar-wrap">
        <div className="price-marker marker-left">
          <span>Benchmark markup (30%)</span>
        </div>
        <div className="price-marker marker-right">
          <span>Benchmark margem (25%)</span>
        </div>
        <div className="price-bar">
          <motion.div className="seg red" initial={{ width: 0 }} whileInView={{ width: '40%' }} transition={{ duration: 0.9 }} viewport={{ once: true }}>
            markup (40%)
          </motion.div>
          <motion.div className="seg yellow" initial={{ width: 0 }} whileInView={{ width: '45%' }} transition={{ duration: 1.1 }} viewport={{ once: true }}>
            custo fixo (45%)
          </motion.div>
          <motion.div className="seg green" initial={{ width: 0 }} whileInView={{ width: '15%' }} transition={{ duration: 1.25 }} viewport={{ once: true }}>
            margem (15%)
          </motion.div>
        </div>
      </div>

      <div className="gap-grid">
        <div className="gap-box red-box">
          <strong>Desvio Markup</strong>
          <b>+10%</b>
          <p>Sua operação consome 10% a mais de markup do que o ideal do setor.</p>
        </div>
        <div className="gap-box green-box">
          <strong>Desvio Custo Fixo</strong>
          <b>0%</b>
          <p>Sua estrutura de custo fixo está alinhada com o ideal.</p>
        </div>
        <div className="gap-box red-box">
          <strong>Desvio Margem</strong>
          <b>-10%</b>
          <p>Sua margem está 10% abaixo do ideal. Você gira, mas cresce pressionado.</p>
        </div>
      </div>
    </div>
  )
}

function RadarGraphic() {
  return (
    <div className="radar-shell">
      <div className="radar-title-row">
        <div className="icon-chip"><Sparkles size={18} /></div>
        <h4>Hexágono Operacional</h4>
      </div>
      <div className="radar-chart">
        <div className="radar-grid one" />
        <div className="radar-grid two" />
        <div className="radar-grid three" />
        <div className="radar-axis axis-top" />
        <div className="radar-axis axis-right-top" />
        <div className="radar-axis axis-right-bottom" />
        <div className="radar-axis axis-left-bottom" />
        <div className="radar-axis axis-left-top" />
        <svg viewBox="0 0 300 300" className="radar-svg">
          <motion.polygon
            points="150,76 194,130 182,176 150,188 112,168 98,134"
            initial={{ opacity: 0, scale: 0.8, transformOrigin: '150px 150px' }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          />
          <motion.polyline
            points="150,76 194,130 182,176 150,188 112,168 98,134 150,76"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
          />
          {[['150','76'],['194','130'],['182','176'],['150','188'],['112','168'],['98','134']].map((pt, i) => {
            const [cx, cy] = pt
            return (
              <motion.circle
                key={i}
                cx={cx}
                cy={cy}
                r="5"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 + i * 0.08 }}
                viewport={{ once: true }}
              />
            )
          })}
        </svg>
        <span className="axis-label top">FINANCEIRO</span>
        <span className="axis-label left">MARKETING</span>
        <span className="axis-label right">COMERCIAL</span>
        <span className="axis-label bottom-left">GESTÃO</span>
        <span className="axis-label bottom-right">OPERAÇÃO</span>
      </div>
    </div>
  )
}

function FunnelGraphic() {
  const steps = [
    { title: '1. Captação (Topo)', sub: 'Dependente de indicação', cls: 'navy' },
    { title: '2. Relacionamento', sub: 'Falta rotina de CRM', cls: 'blue' },
    { title: '3. Fechamento', sub: 'Centralizado no dono', cls: 'electric' },
  ]
  return (
    <div className="funnel-shell">
      <div className="funnel-title-row">
        <div className="icon-chip light"><Funnel size={18} /></div>
        <h4>Funil de Conversão</h4>
      </div>
      <div className="funnel-stack">
        {steps.map((step, i) => (
          <motion.div
            key={step.title}
            className={`funnel-step ${step.cls}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.14, duration: 0.45 }}
            viewport={{ once: true }}
          >
            <strong>{step.title}</strong>
            <span>{step.sub}</span>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function MissionCard({ mission, dark = false }) {
  return (
    <motion.div
      className={`mission-card ${dark ? 'dark' : ''}`}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42 }}
      viewport={{ once: true }}
    >
      <div className="mission-top">
        <div className="mission-left">
          <div className={`mission-order ${dark ? 'green' : 'light'}`}>{mission.order}</div>
          <h4>{mission.title}</h4>
        </div>
        <div className="mission-deadline">{mission.deadline}</div>
      </div>
      <div className="mission-body">
        <div className="mission-col">
          <div className="mission-mini red">Por que fazer?</div>
          <p>{mission.why}</p>
        </div>
        <div className="mission-col">
          <div className="mission-mini green">Como executar?</div>
          <ol>
            {mission.how.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </div>
    </motion.div>
  )
}

function EcosystemCard({ item, index }) {
  const Icon = item.icon
  return (
    <motion.div
      className="eco-card"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.09, duration: 0.42 }}
      viewport={{ once: true }}
    >
      <div className="eco-match">{item.match}</div>
      <div className="eco-icon"><Icon size={20} /></div>
      <div className="eco-eyebrow">{item.eyebrow}</div>
      <h4>{item.title}</h4>
      <p>{item.text}</p>
      <button>{item.cta} <ArrowRight size={14} /></button>
    </motion.div>
  )
}

function HeaderPill() {
  return (
    <div className="raiox-pill">
      <span className="raiox-dot">DE</span>
      <span>RAIO-X NEXT LEVEL • DECFIN SOLUCOES EM GESTAO EMPRESARIAL LTDA</span>
    </div>
  )
}

export default function App() {
  return (
    <div className="nex-app">
      <section className="hero dark-bg">
        <ParticleField />
        <div className="hero-inner">
          <motion.div
            className="nex-logo-wrap"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55 }}
          >
            <div className="nex-logo">
              <span className="nex-white">nex</span>
              <span className="nex-green">Talks</span>
            </div>
            <div className="nex-sub">POR: NEXT TECNOLOGIA</div>
          </motion.div>
        </div>
      </section>

      <section className="hero-message dark-bg">
        <ParticleField />
        <div className="container narrow">
          <motion.h1
            className="giant-headline"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
          >
            Esse não é um evento
            <span> sobre tecnologia.</span>
          </motion.h1>
          <motion.p
            className="giant-subtitle"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.45 }}
            viewport={{ once: true }}
          >
            É sobre como empresas estão sendo reconstruídas através dela.
          </motion.p>
        </div>
      </section>

      <section className="cases-section dark-bg">
        <ParticleField />
        <div className="container">
          <SectionTitle
            title="A mudança não é teórica."
            highlight="Ela já está acontecendo."
            subtitle="Cases reais de transformação"
          />
          <div className="cases-grid">
            {cases.map((item, index) => (
              <CaseCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="report-cover report-dark">
        <div className="container">
          <div className="report-cover-grid">
            <div>
              <HeaderPill />
              <motion.h2
                className="report-cover-title"
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                viewport={{ once: true }}
              >
                Sua operação roda, mas sua <span>Margem e Escala</span> estão comprometidas.
              </motion.h2>
              <p className="report-cover-text">
                A dependência do dono e a mistura financeira mascaram o lucro real do seu modelo de Contabilidade.
              </p>
            </div>

            <motion.div
              className="health-score"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55 }}
              viewport={{ once: true }}
            >
              <div className="health-circle">
                <div className="health-value"><AnimatedNumber value="32" /></div>
                <div className="health-label">HEALTH SCORE</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="report-body light-bg">
        <div className="container">
          <div className="report-block">
            <div className="block-title-row">
              <div className="title-icon white"><BarChart3 size={20} /></div>
              <h3>Engenharia de Preço e Eficiência</h3>
            </div>

            <div className="kpi-grid">
              <motion.div className="kpi-card soft" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} viewport={{ once: true }}>
                <small>BREAK-EVEN</small>
                <strong>R$ 48.500/mês</strong>
                <span>Faturamento p/ empatar</span>
              </motion.div>
              <motion.div className="kpi-card dark" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.06, duration: 0.4 }} viewport={{ once: true }}>
                <small>CUSTO HORA OPERAÇÃO</small>
                <strong>R$ 116,81 / hora</strong>
                <span>Baseado em 220h úteis</span>
              </motion.div>
              <motion.div className="kpi-card soft" initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.12, duration: 0.4 }} viewport={{ once: true }}>
                <small>CAC MÁXIMO IDEAL</small>
                <strong>Máx R$ 45,00</strong>
                <span>Teto para manter margem</span>
              </motion.div>
            </div>

            <BarComposition />
          </div>

          <div className="report-block spacing-top">
            <div className="block-title-row">
              <div className="title-icon white"><MapPinned size={20} /></div>
              <h3>Inteligência Territorial</h3>
              <div className="state-chip">Bauru - SP</div>
            </div>

            <div className="territorial-grid">
              <div className="territorial-kpis">
                <div className="territorial-kpi">
                  <div className="mini-icon"><TrendingUp size={16} /></div>
                  <small>POTENCIAL DE CONSUMO</small>
                  <strong>Alto Volume</strong>
                </div>
                <div className="territorial-kpi">
                  <div className="mini-icon"><CreditCard size={16} /></div>
                  <small>TICKET MÉDIO (LTV)</small>
                  <strong>R$ 150 - 300</strong>
                </div>
                <div className="territorial-kpi">
                  <div className="mini-icon"><Landmark size={16} /></div>
                  <small>PÚBLICO PREDOMINANTE</small>
                  <strong>Classes B e C</strong>
                </div>
                <div className="territorial-kpi">
                  <div className="mini-icon"><Factory size={16} /></div>
                  <small>SATURAÇÃO DE MERCADO</small>
                  <strong>Alta Concorrência</strong>
                </div>
              </div>
              <div className="map-card">
                <div className="map-grid-visual">
                  {Array.from({ length: 120 }).map((_, i) => (
                    <span key={i} className={`map-dot ${(i * 17) % 11 === 0 ? 'active' : ''}`} />
                  ))}
                </div>
                <div className="map-city">Bauru</div>
              </div>
            </div>

            <div className="insight-box">
              <div className="insight-head">
                <CircleHelp size={16} />
                <span>INSIGHT ESTRATÉGICO DO SETOR</span>
              </div>
              <p>
                Como uma empresa do setor de Contabilidade, você opera em uma região de alta concorrência. Nesse cenário, o Custo de Aquisição em mídia paga é alto. Seu ganho de caixa mais rápido virá de táticas de Retenção, CRM, ativação da base atual de clientes no WhatsApp e aumento de ticket médio, equilibrando o jogo digital com a experiência local.
              </p>
            </div>

            <div className="dual-graphics">
              <RadarGraphic />
              <FunnelGraphic />
            </div>
          </div>

          <div className="report-block spacing-top">
            <MissionCard mission={missions[0]} dark />
            <MissionCard mission={missions[1]} />

            <div className="ecosystem-box">
              <div className="ecosystem-head">
                <div className="title-icon white"><ShieldCheck size={20} /></div>
                <div>
                  <h3>Ecossistema next* para você</h3>
                  <p>Baseado nas suas dores, estas são as soluções exatas que implementamos para estancar o sangramento do seu caixa e escalar sua operação.</p>
                </div>
              </div>

              <div className="ecosystem-grid">
                {ecosystemCards.map((item, index) => (
                  <EcosystemCard key={item.title} item={item} index={index} />
                ))}
              </div>
            </div>

            <div className="live-cta-wrap">
              <motion.a
                className="live-cta"
                href="#"
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.995 }}
              >
                <Sparkles size={18} />
                <span>Acompanhe sua empresa ao vivo por IA</span>
                <ArrowRight size={18} />
              </motion.a>

              <div className="finalized-row">
                <div className="final-left">
                  <div className="mini-avatar">DE</div>
                  <div className="final-company">
                    <small>DIAGNÓSTICO FINALIZADO</small>
                    <strong>DECFIN SOLUCOES EM GESTAO EMPRESARIAL LTDA</strong>
                  </div>
                </div>
                <div className="final-action">Refazer Avaliação</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="prototype-section">
        <div className="container">
          <SectionTitle
            pretitle="NEXLEVEL 2.0"
            title="Diagnóstico conversacional"
            highlight="com lógica de inteligência."
            subtitle="Sem LLM por enquanto. Com motor de regras forte, linguagem inteligente e sensação de IA trabalhando."
            light
          />
          <div className="prototype-grid">
            <div className="phone-shell">
              <div className="phone-top">
                <div className="phone-dot" />
                <div className="phone-dot small" />
              </div>
              <div className="phone-header">
                <div className="phone-avatar"><Bot size={18} /></div>
                <div>
                  <strong>NexLevel</strong>
                  <span>análise conversacional</span>
                </div>
              </div>
              <div className="chat-area">
                {chatFlow.map((item, index) => (
                  <ChatBubble key={index} item={item} index={index} />
                ))}
              </div>
            </div>

            <div className="prototype-side">
              <div className="proto-card">
                <div className="proto-head">
                  <div className="proto-icon"><Wallet size={18} /></div>
                  <div>
                    <h4>Sem LLM agora?</h4>
                    <p>Sem problema. Dá para simular inteligência com regras, pesos contextuais e narrativa explicável.</p>
                  </div>
                </div>
              </div>

              <div className="proto-card">
                <div className="proto-head">
                  <div className="proto-icon"><MonitorSmartphone size={18} /></div>
                  <div>
                    <h4>Saída com cara de IA</h4>
                    <p>Resumo executivo, sinais, confiança, prioridade e missões em linguagem de inteligência aplicada.</p>
                  </div>
                </div>
              </div>

              <div className="proto-card dark-proto">
                <div className="proto-mini-title">Motor recomendado agora</div>
                <ul>
                  <li>auth com login e senha</li>
                  <li>questionário chat-style</li>
                  <li>score determinístico por dimensão</li>
                  <li>confiança em três camadas</li>
                  <li>KPIs derivados e benchmark</li>
                  <li>missões condicionais e ecossistema next</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
