import './App.css';

const tokenAddress = 'EQDtyHVOGkgQkLnI5r3iVSJ55ReJiQ-trvXeOtWH6AdUZmT0';

const explorerUrl = `https://tonviewer.com/${tokenAddress}`;

function App() {
  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(tokenAddress);
      alert('NH Token address copied!');
    } catch {
      alert('Copy the address directly from the Token section.');
    }
  };

  return (
    <main>
      <nav className="navbar">
        <a className="brand" href="#home">
          <span className="brand-icon">NH</span>
          <span>NH TOKEN</span>
        </a>
        <div className="nav-links">
          <a href="#ecosystem">Ecosystem</a>
          <a href="#token">Token</a>
          <a href="#roadmap">Roadmap</a>
          <a href="#community">Community</a>
        </div>
        <a className="nav-button" href={explorerUrl} target="_blank" rel="noreferrer">
          Explore Token ↗
        </a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <div className="eyebrow">BUILT ON TON · DRIVEN BY INNOVATION</div>
          <h1>
            Introducing <span>NH Token</span>
          </h1>
          <p className="hero-subtitle">Nishanns — Building a connected digital ecosystem.</p>
          <p className="hero-description">
            Bringing blockchain technology, AI innovation, digital services
            and community utility together through the TON ecosystem.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#ecosystem">Discover the Ecosystem</a>
            <a className="secondary-button" href={explorerUrl} target="_blank" rel="noreferrer">
              View on TON ↗
            </a>
          </div>
          <div className="hero-note">A vision built around transparency, utility and community.</div>
        </div>
        <div className="hero-visual">
          <div className="orb">
            <div className="orb-inner">NH</div>
          </div>
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>
          <div className="floating-label">NISHANNS</div>
        </div>
      </section>

      <section className="intro section">
        <div className="eyebrow">THE NH VISION</div>
        <h2>More than a token.<br /><span>A growing ecosystem.</span></h2>
        <p>
          NH Token is a community-focused digital token on The Open Network (TON).
          Its broader vision is to connect blockchain, intelligent technology,
          digital services and practical utility in one evolving ecosystem.
        </p>
      </section>

      <section className="section ecosystem" id="ecosystem">
        <div className="section-heading">
          <div className="eyebrow">CONNECTED POSSIBILITIES</div>
          <h2>The NH Ecosystem</h2>
          <p>Different areas of innovation working towards one connected vision.</p>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <div className="feature-icon">◈</div>
            <h3>Blockchain & TON</h3>
            <p>Building around the TON network, digital ownership and transparent on-chain activity.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">✳</div>
            <h3>AI & Analytics</h3>
            <p>Developing AI-powered analytics and intelligent tools for data-driven insights.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">↗</div>
            <h3>DeFi & Liquidity</h3>
            <p>Exploring decentralized exchange integration, liquidity monitoring and responsible market tools.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">◎</div>
            <h3>Buyback & Scarcity</h3>
            <p>Developing transparent reserve and buyback strategies with risk controls.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">▣</div>
            <h3>Digital Services</h3>
            <p>Future plans include digital services, subscriptions and technology-enabled experiences.</p>
          </article>
          <article className="feature-card">
            <div className="feature-icon">◇</div>
            <h3>Community</h3>
            <p>Encouraging education, participation, collaboration and long-term ecosystem development.</p>
          </article>
        </div>
      </section>

      <section className="token-section section" id="token">
        <div className="token-copy">
          <div className="eyebrow">THE DIGITAL ASSET</div>
          <h2>Meet <span>NH Token</span></h2>
          <p>
            NH, also known as Nishanns, is built on TON. Explore its on-chain
            information and verify the token address using the blockchain explorer.
          </p>
          <div className="token-details">
            <div><span>Token name</span><strong>NH Token (Nishanns)</strong></div>
            <div><span>Symbol</span><strong>NH</strong></div>
            <div><span>Network</span><strong>The Open Network (TON)</strong></div>
            <div><span>Decimals</span><strong>9</strong></div>
          </div>
          <div className="address-box">
            <span>{tokenAddress}</span>
            <button onClick={copyAddress}>Copy</button>
          </div>
          <a className="primary-button" href={explorerUrl} target="_blank" rel="noreferrer">
            Verify on TON Explorer ↗
          </a>
        </div>
        <div className="token-art">
          <div className="coin"><span>NH</span></div>
          <div className="coin-caption">NISHANNS · TON ECOSYSTEM</div>
        </div>
      </section>

      <section className="section roadmap" id="roadmap">
        <div className="section-heading">
          <div className="eyebrow">THE JOURNEY AHEAD</div>
          <h2>Building step by step.</h2>
          <p>Areas of development in the NH ecosystem. These are plans, not claims of completed services.</p>
        </div>
        <div className="roadmap-list">
          <div className="roadmap-item"><span>01</span><div><h3>Foundation & Community</h3><p>Token information, transparency, education and community growth.</p></div><small>FOUNDATION</small></div>
          <div className="roadmap-item"><span>02</span><div><h3>Technology & Integrations</h3><p>Continue development of TON integrations, AI analytics and monitoring tools.</p></div><small>IN DEVELOPMENT</small></div>
          <div className="roadmap-item"><span>03</span><div><h3>Utility & Digital Services</h3><p>Explore payments, subscriptions and useful digital experiences.</p></div><small>PLANNED</small></div>
          <div className="roadmap-item"><span>04</span><div><h3>Ecosystem Expansion</h3><p>Grow partnerships, community participation and practical utility.</p></div><small>FUTURE VISION</small></div>
        </div>
      </section>

      <section className="community-section" id="community">
        <div className="eyebrow">BE PART OF THE JOURNEY</div>
        <h2>Innovation grows<br /><span>when we build together.</span></h2>
        <p>Explore NH Token, follow its development and be part of the community.</p>
        <a className="primary-button" href={explorerUrl} target="_blank" rel="noreferrer">
          Explore NH Token ↗
        </a>
      </section>

      <footer>
        <a className="brand" href="#home"><span className="brand-icon">NH</span> NH TOKEN</a>
        <p>Built on TON. Driven by innovation. Powered by community. Focused on utility.</p>
        <small>© {new Date().getFullYear()} NH Token (Nishanns). Digital asset information is provided for informational purposes.</small>
      </footer>
    </main>
  );
}

export default App;
