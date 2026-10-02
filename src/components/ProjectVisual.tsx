import {
  Bot,
  Check,
  ChevronRight,
  Code2,
  Coffee,
  GraduationCap,
  LayoutDashboard,
  MessageSquare,
  Network,
  Send,
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react'
import type { ProjectVisual as Visual } from '../data/projects'

export default function ProjectVisual({ variant }: { variant: Visual }) {
  return (
    <div className={`project-visual visual-${variant}`} aria-hidden="true">
      <span className="mockup-label">
        {variant === 'business' || variant === 'teacher'
          ? 'CONCEPT PREVIEW'
          : 'INTERFACE STUDY'}
      </span>
      {variant === 'pos' && (
        <div className="pos-window">
          <div className="window-bar">
            <div className="window-dots">
              <i />
              <i />
              <i />
            </div>
            <span>restaurant / workspace</span>
            <span className="mockup-pill">POS</span>
          </div>
          <div className="pos-content">
            <div className="pos-sidebar">
              <div className="pos-logo">
                <UtensilsCrossed size={15} />
              </div>
              <LayoutDashboard size={14} />
              <ShoppingBag size={14} />
              <Coffee size={14} />
            </div>
            <div className="pos-main">
              <div className="mockup-heading">
                <div>
                  <span className="micro-text">YOUR RESTAURANT, IN SYNC</span>
                  <h4>Table overview</h4>
                </div>
                <span className="mockup-pill">7 tables</span>
              </div>
              <div className="table-grid">
                {Array.from({ length: 7 }, (_, i) => (
                  <div
                    className={`restaurant-table ${i === 1 || i === 4 ? 'table-occupied' : ''}`}
                    key={i}
                  >
                    <span className="table-icon">◫</span>
                    <b>Table {String(i + 1).padStart(2, '0')}</b>
                    <small>
                      {i === 1 || i === 4 ? 'Occupied' : 'Available'}
                    </small>
                  </div>
                ))}
              </div>
            </div>
            <div className="pos-order">
              <span className="micro-text">ORDER WORKFLOW</span>
              <div className="order-illustration">
                <Coffee size={24} />
              </div>
              <b>
                Every order.
                <br />
                One workspace.
              </b>
              <div className="skeleton-line" />
              <div className="skeleton-line short" />
              <span className="order-check">
                <Check size={10} />
                Connected operations
              </span>
            </div>
          </div>
        </div>
      )}
      {variant === 'sofra' && (
        <div className="sofra-window">
          <div className="sofra-nav">
            <b>
              sofra<span>®</span>
            </b>
            <span>Menu · Our story · Reserve</span>
            <span>EN⌄</span>
          </div>
          <div className="sofra-body">
            <span className="micro-text">GATHER. TASTE. ENJOY.</span>
            <h4>
              Good food.
              <br />
              Great company.
            </h4>
            <div className="sofra-button">
              Explore the menu
              <ChevronRight size={11} />
            </div>
            <div className="food-art">
              <div className="plate">
                <div className="food-leaf leaf-one" />
                <div className="food-leaf leaf-two" />
                <div className="food-leaf leaf-three" />
                <div className="food-tomato tomato-one" />
                <div className="food-tomato tomato-two" />
                <div className="food-noodle" />
                <div className="food-noodle noodle-two" />
                <div className="food-noodle noodle-three" />
              </div>
            </div>
          </div>
          <div className="sofra-footer">
            <span>Made with care. Shared with love.</span>
            <UtensilsCrossed size={12} />
          </div>
        </div>
      )}
      {variant === 'teacher' && (
        <div className="teacher-window">
          <div className="teacher-icon">
            <GraduationCap size={27} />
          </div>
          <span className="micro-text">AI TEACHER XORAZM</span>
          <h4>
            A little guidance.
            <br />A world of potential.
          </h4>
          <div className="chat-bubble">
            <Sparkles size={14} />
            <span>What would you like to learn today?</span>
          </div>
          <div className="chat-topics">
            <span>Mathematics</span>
            <span>Science</span>
            <span>English</span>
          </div>
          <div className="chat-input">
            <span>Let’s explore an idea...</span>
            <Send size={12} />
          </div>
        </div>
      )}
      {variant === 'lab' && (
        <div className="lab-window">
          <div className="window-bar">
            <div className="window-dots">
              <i />
              <i />
              <i />
            </div>
            <span>clustering_experiment.ipynb</span>
            <Code2 size={12} />
          </div>
          <div className="lab-content">
            <div className="lab-code">
              <span className="micro-text">01 / EXPLORING PATTERNS</span>
              <p>
                <span>from</span> sklearn.cluster
                <br />
                <span>import</span> KMeans
              </p>
              <p>
                model = KMeans(
                <br />
                &nbsp; n_clusters=<b>3</b>
                <br />)
              </p>
              <span className="lab-running">
                <span className="status-dot" />
                curiosity is the input
              </span>
            </div>
            <svg viewBox="0 0 200 160" className="scatter-chart">
              <path d="M15 10V145H190" fill="none" stroke="#3b3e54" />
              {Array.from({ length: 54 }, (_, i) => {
                const cluster = i % 3
                return (
                  <circle
                    key={i}
                    cx={42 + cluster * 54 + Math.sin(i * 4) * 22}
                    cy={100 - cluster * 22 + Math.cos(i * 7) * 25}
                    r="2.4"
                    fill={['#a999ef', '#7dd2ce', '#dbb888'][cluster]}
                    opacity=".8"
                  />
                )
              })}
              <text x="170" y="158" fill="#7e8099" fontSize="7">
                feature 1
              </text>
            </svg>
          </div>
          <div className="lab-bottom">
            <span>KMeans</span>
            <span>DBSCAN</span>
            <span>PCA</span>
            <span>+ more experiments</span>
          </div>
        </div>
      )}
      {variant === 'telegram' && (
        <div className="telegram-art">
          <div className="telegram-orbit" />
          <div className="telegram-float float-bot">
            <Bot size={22} />
          </div>
          <div className="telegram-float float-chat">
            <MessageSquare size={20} />
          </div>
          <div className="phone-frame">
            <div className="phone-notch" />
            <div className="phone-nav">
              <ChevronRight size={12} />
              <span>Web App</span>
              <span>•••</span>
            </div>
            <div className="telegram-logo">
              <Send size={31} />
            </div>
            <h4>Right in your chat.</h4>
            <p>Ideas, just a tap away.</p>
            <div className="phone-feature">
              <Bot size={14} />
              <span>Smart bots</span>
              <ChevronRight size={12} />
            </div>
            <div className="phone-feature">
              <Network size={14} />
              <span>Connected apps</span>
              <ChevronRight size={12} />
            </div>
            <div className="phone-cta">Explore possibilities ↗</div>
          </div>
        </div>
      )}
      {variant === 'business' && (
        <div className="business-art">
          <div className="business-core">
            <Sparkles size={30} />
            <span>AI</span>
          </div>
          <div className="business-node node-one">
            <span>↗</span>Predict
          </div>
          <div className="business-node node-two">
            <span>◎</span>Understand
          </div>
          <div className="business-node node-three">
            <span>⌘</span>Automate
          </div>
          <svg viewBox="0 0 450 280">
            <path
              d="M225 140 115 72M225 140 355 106M225 140 155 231"
              stroke="#716498"
              strokeWidth="1"
              strokeDasharray="4 5"
              fill="none"
            />
            <circle
              cx="225"
              cy="140"
              r="91"
              stroke="#625879"
              fill="none"
              opacity=".22"
            />
            <circle
              cx="225"
              cy="140"
              r="117"
              stroke="#625879"
              fill="none"
              opacity=".12"
            />
          </svg>
          <span className="business-caption">
            REAL PROBLEMS. INTELLIGENT POSSIBILITIES.
          </span>
        </div>
      )}
    </div>
  )
}
