import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../assets/home.css';

const rawHTML = `

<!-- ══ PRE-LAUNCH BANNER ══ -->
<div class="pl-banner"><button class="close-banner" onclick="this.parentElement.style.display='none'" style="background:transparent;border:none;color:white;cursor:pointer;font-size:16px;position:absolute;right:20px;top:50%;transform:translateY(-50%);z-index:9999;">✕</button>
  <div class="pl-badge">🚀 Pre-Launch</div>
  <div class="pl-text">🇨🇦 Canada &nbsp;·&nbsp; 🇺🇸 USA &nbsp;·&nbsp; 🇬🇧 UK &nbsp;·&nbsp; 🇦🇺 Australia &nbsp;·&nbsp; 🇳🇿 NZ &nbsp;— <strong>Join the pre-launch waitlist</strong></div>
  <div class="pl-countdown">
    <div class="pl-cd-unit"><div class="pl-cd-n" id="cd-d">89</div><div class="pl-cd-l">Days</div></div>
    <div class="pl-cd-sep">:</div>
    <div class="pl-cd-unit"><div class="pl-cd-n" id="cd-h">23</div><div class="pl-cd-l">Hrs</div></div>
    <div class="pl-cd-sep">:</div>
    <div class="pl-cd-unit"><div class="pl-cd-n" id="cd-m">59</div><div class="pl-cd-l">Min</div></div>
    <div class="pl-cd-sep">:</div>
    <div class="pl-cd-unit"><div class="pl-cd-n" id="cd-s">59</div><div class="pl-cd-l">Sec</div></div>
  </div>
  <button class="pl-btn" onclick="scrollToWaitlist()">Join the Waitlist →</button>
</div>

<!-- ══════════════════════════════
     NAV
══════════════════════════════ -->
<nav id="mainNav">
  <div class="nav-inner">
    <a class="nav-logo" href="#" onclick="scrollToTop()">
      <div style="display:flex; align-items:center; gap:10px; text-decoration:none;">
        <div style="width:36px; height:36px; background:#00C9B8; border-radius:10px; display:flex; align-items:center; justify-content:center; color:white;">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
        </div>
        <span style="font-family:serif; font-size:20px; font-weight:bold; color:#0A192F; letter-spacing:-0.5px;">
          <span style="color:#00C9B8;">Nest</span>Arrival
        </span>
      </div>
    </a>
    <div class="nav-links">
      <a class="nav-link" href="#verify">Verification</a>
      <a class="nav-link" href="#how">How it works</a>
      <a class="nav-link" href="#trust">Why us</a>
      <a class="nav-link" href="#waitlist" onclick="scrollToWaitlist()">Waitlist</a>
    </div>
    <div class="nav-right">
      <button class="nav-cta-ghost" onclick="openModal('owner')">List Property</button>
      
    </div>
  </div>
</nav>

<!-- ══════════════════════════════
     HERO
══════════════════════════════ -->
<section class="hero" id="top">
  <div class="hero-left">
    <div class="immigrants-slogan">
      <div class="is-line"></div>
      <div class="is-text">For Immigrants · By Immigrants</div>
      <div class="is-line"></div>
    </div>
    <div class="hero-badge">🚀 Pre-Launch · Join the Waitlist</div>

    <h1 class="hero-h1">Find Your Perfect Home.<br><em>Direct. Verified.</em><br>Hassle-Free.</h1>
    <p class="hero-sub">Moving abroad? Find your verified room before you board. No middlemen, no scams, no stress. Built for immigrants, by immigrants.</p>

    <!-- Location search -->
    <div class="search-bar">
      <svg class="sb-icon" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
      <input class="sb-input" id="locationSearch" placeholder="Search city, area or PIN code..." type="text" onkeydown="if(event.key==='Enter')handleSearch()"/>
      <button class="sb-submit" onclick="handleSearch()">Search</button>
    </div>
    <div class="search-pills">
      <span class="sp" onclick="setLocation('Brampton, ON')">📍 Brampton</span>
      <span class="sp" onclick="setLocation('Toronto, ON')">📍 Toronto</span>
      <span class="sp" onclick="setLocation('Surrey, BC')">📍 Surrey</span>
      <span class="sp" onclick="setLocation('Mississauga, ON')">📍 Mississauga</span>
      <span class="sp" onclick="setLocation('London, UK')">📍 London</span>
    </div>

    <!-- Persona toggle -->
    <div class="persona-toggle">
      <button class="pt-btn active" id="pt-tenant" onclick="setPersona('tenant')">✈️ I am a Tenant</button>
      <button class="pt-btn" id="pt-owner" onclick="setPersona('owner')">🏠 I am an Owner</button>
    </div>

    <div class="hero-ctas" id="heroCtas">
      <button class="btn-primary" onclick="scrollToWaitlist()">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        Join the Waitlist
      </button>
      <button class="btn-secondary" onclick="document.getElementById('verify').scrollIntoView({behavior:'smooth'})">
        See How It Works →
      </button>
    </div>

    <div class="hero-trust">
      <div class="hero-trust-pill">Pre-launch waitlist</div>
      <div class="hero-trust-pill">Verified users only</div>
      <div class="hero-trust-pill">Direct communication</div>
      <div class="hero-trust-pill">For immigrants, by immigrants</div>
    </div>
  </div>

  <div class="hero-right">
    <div class="room-collage">
      <!-- Top-left: Luxury apartment abroad -->
      <div class="room-tile">
        <img src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&h=500&fit=crop&q=80" alt="Luxury apartment interior abroad" loading="eager"/>
        <div class="room-label available">Luxury Apartment · Available</div>
      </div>
      <!-- Top-right: Luxury apartment abroad -->
      <div class="room-tile">
        <img src="https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=500&h=500&fit=crop&q=80" alt="Luxury apartment living room abroad" loading="eager"/>
        <div class="room-label">Luxury Apartment · Abroad</div>
      </div>
      <!-- Bottom-left: Luxury apartment abroad -->
      <div class="room-tile">
        <img src="https://images.unsplash.com/photo-1560448204-61dc36dc98c8?w=500&h=500&fit=crop&q=80" alt="Luxury apartment bedroom abroad" loading="eager"/>
        <div class="room-label">Luxury Apartment · Abroad</div>
      </div>
      <!-- Bottom-right: Luxury apartment abroad -->
      <div class="room-tile">
        <img src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=500&h=500&fit=crop&q=80" alt="Luxury apartment view abroad" loading="eager"/>
        <div class="room-label">Luxury Apartment · Abroad</div>
      </div>
    </div>

    <!-- floating cards sit above collage -->
    <div class="hero-float-card card1">
      <div class="hfc-icon green">✅</div>
      <div>
        <div class="hfc-label">All rooms</div>
        <div class="hfc-val">ID Verified</div>
      </div>
    </div>

    <div class="hero-float-card card2">
      <div class="hfc-icon gold">🔒</div>
      <div>
        <div class="hfc-label">Pre-launch</div>
        <div class="hfc-val">Waitlist</div>
      </div>
    </div>
  </div>
</section>

<!-- STATS BAR -->
<div class="stats-bar">
  <div class="stats-inner">
    <div class="stat-item"><div class="stat-n"><span>100%</span></div><div class="stat-l">Verified rooms</div></div>
    <div class="stat-item"><div class="stat-n"><span>5</span></div><div class="stat-l">Countries launching</div></div>
    <div class="stat-item"><div class="stat-n"><span>72</span>hr</div><div class="stat-l">Avg. response time</div></div>
  </div>
  <!-- Country flags strip -->
  <div style="max-width:1280px;margin:22px auto 0;padding-top:22px;border-top:1px solid rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap">
    <div style="font-size:11px;font-weight:700;color:rgba(255,255,255,.3);letter-spacing:1.5px;text-transform:uppercase;margin-right:6px">Launching in:</div>
    <div style="display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:100px;padding:8px 18px">
      <span style="font-size:18px">🇨🇦</span><span style="font-size:13px;font-weight:700;color:#fff">Canada</span>
    </div>
    <div style="display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:100px;padding:8px 18px">
      <span style="font-size:18px">🇺🇸</span><span style="font-size:13px;font-weight:700;color:#fff">USA</span>
    </div>
    <div style="display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:100px;padding:8px 18px">
      <span style="font-size:18px">🇬🇧</span><span style="font-size:13px;font-weight:700;color:#fff">United Kingdom</span>
    </div>
    <div style="display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:100px;padding:8px 18px">
      <span style="font-size:18px">🇦🇺</span><span style="font-size:13px;font-weight:700;color:#fff">Australia</span>
    </div>
    <div style="display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);border-radius:100px;padding:8px 18px">
      <span style="font-size:18px">🇳🇿</span><span style="font-size:13px;font-weight:700;color:#fff">New Zealand</span>
    </div>
    <div style="font-size:12px;color:rgba(255,255,255,.25);margin-left:6px">+ more coming 2026 →</div>
  </div>
</div>

<!-- TICKER -->
<div class="ticker">
  <div class="ticker-track">
    <span class="ticker-item">🛡️ Government ID Verified<span class="ticker-sep">·</span></span>
    <span class="ticker-item">🔒 Verified Listings<span class="ticker-sep">·</span></span>
    <span class="ticker-item">📞 Direct Owner Contact<span class="ticker-sep">·</span></span>
    <span class="ticker-item">🚀 Pre-Launch · Join the Waitlist<span class="ticker-sep">·</span></span>
    <span class="ticker-item">🌍 For Immigrants · By Immigrants<span class="ticker-sep">·</span></span>
    <span class="ticker-item">🌐 Canada · USA · UK · Australia · NZ<span class="ticker-sep">·</span></span>
    <span class="ticker-item">🛡️ Government ID Verified<span class="ticker-sep">·</span></span>
    <span class="ticker-item">🔒 Verified Listings<span class="ticker-sep">·</span></span>
    <span class="ticker-item">📞 Direct Owner Contact<span class="ticker-sep">·</span></span>
    <span class="ticker-item">🚀 Pre-Launch · Join the Waitlist<span class="ticker-sep">·</span></span>
    <span class="ticker-item">🌍 For Immigrants · By Immigrants<span class="ticker-sep">·</span></span>
  </div>
</div>

<!-- ══════════════════════════════
     VERIFICATION SECTION
══════════════════════════════ -->
<section class="sec verify-bg" id="verify">
  <div class="sec-inner">
    <div class="reveal">
      <div class="sec-tag">Identity & Verification</div>
      <div class="sec-h">Get Verified in <em>4 Simple Steps</em></div>
      <div class="sec-p">Every person on NestArrival is verified before they can connect. Choose your verification method — we make it quick and seamless.</div>
    </div>

    <div class="verify-grid">
      <div class="verify-card active reveal reveal-delay-1">
        <div class="vc-top">
          <div class="vc-icon teal">🪪</div>
          <div class="vc-check"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></div>
        </div>
        <div class="vc-title">Government ID Verification</div>
        <div class="vc-sub">Aadhaar · Passport · Driving Licence</div>
        <div class="vc-desc">Upload a government-issued photo ID. Our system verifies authenticity within minutes. Supported across 40+ countries worldwide.</div>
        <div class="vc-tag">⚡ Most Popular</div>
      </div>

      <div class="verify-card reveal reveal-delay-2">
        <div class="vc-top">
          <div class="vc-icon gold">📱</div>
          <div class="vc-check"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></div>
        </div>
        <div class="vc-title">Phone + Email OTP</div>
        <div class="vc-sub">Instant authentication</div>
        <div class="vc-desc">Receive a one-time password on your registered phone and email. Two-factor authentication ensures only you can access your account.</div>
        <div class="vc-tag">⚡ Takes 60 seconds</div>
      </div>

      <div class="verify-card reveal reveal-delay-3">
        <div class="vc-top">
          <div class="vc-icon coral">🤳</div>
          <div class="vc-check"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></div>
        </div>
        <div class="vc-title">Video Verification / Selfie Check</div>
        <div class="vc-sub">Real-time identity confirmation</div>
        <div class="vc-desc">Take a quick selfie holding your ID. Our system performs a live liveness check to confirm you're a real person — not a photo or deepfake.</div>
        <div class="vc-tag">🔒 Highest security</div>
      </div>

      <div class="verify-card reveal reveal-delay-4">
        <div class="vc-top">
          <div class="vc-icon green">📄</div>
          <div class="vc-check"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg></div>
        </div>
        <div class="vc-title">Property Ownership Proof</div>
        <div class="vc-sub">Utility bill · Registry · Rental Agreement</div>
        <div class="vc-desc">Owners upload a utility bill, property registry document, or existing rental agreement. Tenants can upload pay slips or bank statements.</div>
        <div class="vc-tag">🏠 Owners only</div>
      </div>
    </div>

    <div class="verify-note reveal">
      <div class="verify-note-icon">ℹ️</div>
      <div><strong style="color:var(--ink)">Verification requirement:</strong> All users must complete at least 1–2 verification steps to browse listings and contact other users. This ensures every person on NestArrival is who they say they are — keeping the community safe and scam-free.</div>
    </div>
  </div>
</section>

<!-- ══════════════════════════════
     HOW IT WORKS
══════════════════════════════ -->
<section class="sec how-bg" id="how">
  <div class="sec-inner">
    <div class="reveal">
      <div class="sec-tag">Simple Process</div>
      <div class="sec-h">How It Works</div>
      <div class="sec-p" style="margin-bottom:32px">A clear journey for every user — whether you're finding a home or listing one.</div>
    </div>

    <div class="how-tabs reveal">
      <button class="how-tab active" onclick="switchFlow('tenant',this)">✈️ I'm a Tenant</button>
      <button class="how-tab" onclick="switchFlow('owner',this)">🏠 I'm an Owner</button>
    </div>

    <!-- TENANT FLOW -->
    <div class="how-flow active" id="flow-tenant">
      <div class="how-step reveal reveal-delay-1">
        <div class="how-step-num">🔍<div class="how-step-n">1</div></div>
        <div class="how-step-title">Browse</div>
        <div class="how-step-desc">Search verified listings by city, budget, and room type. Filter by your needs.</div>
      </div>
      <div class="how-step reveal reveal-delay-2">
        <div class="how-step-num">✅<div class="how-step-n">2</div></div>
        <div class="how-step-title">Verify</div>
        <div class="how-step-desc">Complete ID verification in under 2 minutes. Unlock direct contact with owners.</div>
      </div>
      <div class="how-step reveal reveal-delay-3">
        <div class="how-step-num">💬<div class="how-step-n">3</div></div>
        <div class="how-step-title">Connect</div>
        <div class="how-step-desc">Message owners directly — no broker, no middleman. Chat, video call, schedule visits.</div>
      </div>
      <div class="how-step reveal reveal-delay-4">
        <div class="how-step-num">🏠<div class="how-step-n">4</div></div>
        <div class="how-step-title">Move In</div>
        <div class="how-step-desc">Agree on terms, sign digitally, pay rent — and move into your verified home.</div>
      </div>
    </div>

    <!-- OWNER FLOW -->
    <div class="how-flow" id="flow-owner">
      <div class="how-step">
        <div class="how-step-num">📝<div class="how-step-n">1</div></div>
        <div class="how-step-title">List</div>
        <div class="how-step-desc">Create your property listing with photos, price, and details. Free to list — always.</div>
      </div>
      <div class="how-step">
        <div class="how-step-num">✅<div class="how-step-n">2</div></div>
        <div class="how-step-title">Verify</div>
        <div class="how-step-desc">Verify your identity and property ownership. Verified listings get 3× more inquiries.</div>
      </div>
      <div class="how-step">
        <div class="how-step-num">👥<div class="how-step-n">3</div></div>
        <div class="how-step-title">Get Leads</div>
        <div class="how-step-desc">Receive messages from verified tenants only. No spam, no brokers, no time-wasters.</div>
      </div>
      <div class="how-step">
        <div class="how-step-num">🤝<div class="how-step-n">4</div></div>
        <div class="how-step-title">Close Deal</div>
        <div class="how-step-desc">Agree on terms directly with your tenant. Sign agreement and welcome them home.</div>
      </div>
    </div>
  </div>
</section>

<!-- ══════════════════════════════
     FOUNDER STORY
══════════════════════════════ -->
<section class="sec founder-bg" id="founder">
  <style>
  .founder-bg{background:linear-gradient(180deg,#FFFAF3 0%,#FFF6EA 100%);position:relative;overflow:hidden}
  .founder-bg::before{content:'';position:absolute;top:-30%;right:-10%;width:50%;height:90%;background:radial-gradient(ellipse,rgba(0,102,68,.06) 0%,transparent 65%);pointer-events:none}
  .founder-bg::after{content:'';position:absolute;bottom:-20%;left:-10%;width:45%;height:80%;background:radial-gradient(ellipse,rgba(232,160,32,.07) 0%,transparent 65%);pointer-events:none}
  .founder-grid{display:grid;grid-template-columns:340px 1fr;gap:64px;align-items:start;max-width:1100px;margin:0 auto;position:relative;z-index:1}
  .founder-card{background:#fff;border:1px solid var(--border);border-radius:24px;padding:32px 26px;text-align:center;box-shadow:0 12px 40px rgba(13,17,23,.06);position:sticky;top:100px}
  .founder-photo{width:120px;height:120px;border-radius:50%;background:linear-gradient(135deg,#006644 0%,#00C9B8 100%);display:flex;align-items:center;justify-content:center;color:#fff;font-size:42px;font-weight:700;margin:0 auto 18px;font-family:'DM Sans',sans-serif}
  .founder-name{font-size:20px;font-weight:700;color:var(--ink);margin-bottom:4px}
  .founder-role{font-size:13px;color:var(--ink2);margin-bottom:18px;letter-spacing:.3px}
  .founder-journey{display:flex;flex-direction:column;gap:8px;text-align:left;margin-top:18px;padding-top:18px;border-top:1px solid var(--border)}
  .founder-journey-h{font-size:11px;font-weight:700;color:var(--teal);letter-spacing:1.2px;margin-bottom:6px}
  .founder-journey-item{font-size:13px;color:var(--ink2);display:flex;align-items:center;gap:8px}
  .founder-journey-dot{width:6px;height:6px;border-radius:50%;background:var(--gold);flex-shrink:0}
  .founder-content{max-width:680px}
  .founder-tag{display:inline-flex;align-items:center;gap:6px;background:rgba(0,102,68,.08);border:1px solid rgba(0,102,68,.15);color:#006644;font-size:11px;font-weight:700;padding:6px 14px;border-radius:100px;letter-spacing:1.2px;margin-bottom:18px}
  .founder-h{font-family:'DM Sans',sans-serif;font-size:42px;line-height:1.15;font-weight:700;color:var(--ink);letter-spacing:-1px;margin-bottom:28px}
  .founder-h em{font-style:italic;color:#006644;font-weight:600}
  .founder-body p{font-size:16px;line-height:1.78;color:var(--ink2);margin-bottom:18px}
  .founder-body p strong{color:var(--ink);font-weight:600}
  .founder-quote{border-left:3px solid var(--gold);padding:6px 0 6px 20px;margin:24px 0;font-size:18px;line-height:1.6;color:var(--ink);font-style:italic;font-weight:500}
  .founder-pillars{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin:28px 0;background:rgba(0,102,68,.04);border:1px solid rgba(0,102,68,.12);border-radius:16px;padding:22px}
  .founder-pillar{display:flex;gap:10px;align-items:flex-start}
  .founder-pillar-ic{width:28px;height:28px;border-radius:8px;background:#006644;color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}
  .founder-pillar-t{font-size:13.5px;color:var(--ink);line-height:1.5;font-weight:500}
  .founder-cta{margin-top:28px;display:flex;flex-wrap:wrap;gap:12px}
  .founder-sign{margin-top:32px;padding-top:24px;border-top:1px solid var(--border);font-size:15px;color:var(--ink2);line-height:1.7}
  .founder-sign strong{color:#006644;font-weight:700;font-size:16px}
  @media (max-width:880px){
    .founder-grid{grid-template-columns:1fr;gap:32px}
    .founder-card{position:static;max-width:340px;margin:0 auto}
    .founder-h{font-size:30px}
    .founder-pillars{grid-template-columns:1fr}
    .founder-body p{font-size:15px}
  }
  </style>
  <div class="sec-inner">
    <div class="founder-grid">
      <aside class="founder-card reveal">
        <div class="founder-name">From the Founder</div>
        <div class="founder-role">Built by an immigrant, for immigrants</div>
        <div class="founder-journey">
          <div class="founder-journey-h">5 YEARS · 6 CITIES</div>
          <div class="founder-journey-item"><span class="founder-journey-dot"></span>Brampton, ON</div>
          <div class="founder-journey-item"><span class="founder-journey-dot"></span>Windsor, ON</div>
          <div class="founder-journey-item"><span class="founder-journey-dot"></span>Charlottetown, PEI</div>
          <div class="founder-journey-item"><span class="founder-journey-dot"></span>Calgary, AB</div>
          <div class="founder-journey-item"><span class="founder-journey-dot"></span>Edmonton, AB</div>
          <div class="founder-journey-item"><span class="founder-journey-dot"></span>Vancouver, BC</div>
        </div>
      </aside>
      <div class="founder-content reveal reveal-delay-1">
        <div class="founder-tag">🇨🇦 FOUNDER'S STORY</div>
        <h2 class="founder-h">Two bags, big dreams,<br/><em>and one contact saved in my phone.</em></h2>
        <div class="founder-body">
          <p>Five years ago I landed in Canada from India.</p>
          <p>I had two bags, big dreams, and one contact saved in my phone. My uncle. That was my entire housing plan. I found my first room in Brampton through him. It wasn't great. But I was grateful. I didn't know what else to do.</p>
          <p>Then life moved me. Windsor. Charlottetown. Calgary. Edmonton. Vancouver. <strong>6 cities across Canada in 5 years.</strong></p>
          <p>And every single time I had to find a new place — the same exhausting, terrifying process started again.</p>
          <div class="founder-quote">Scrolling through listings at 2am. Messaging strangers on Kijiji and Facebook. Sending money to people I'd never met. Taking screenshots of conversations as evidence. Just in case.</div>
          <p><strong>No verification. No protection. No one to call if something went wrong.</strong></p>
          <p>I was an immigrant in a new country. I didn't know the system. I didn't have connections. I was starting from zero every single time.</p>
          <p>I was lucky most of the time.</p>
          <p>But I watched friends get scammed out of deposits. I watched people land at Toronto Pearson with nowhere to go. I watched families sleep in cars their first week in Canada.</p>
          <p><strong>This isn't a small problem.</strong> This is the first experience millions of immigrants have in their new country. And nobody was solving it properly.</p>
          <p>So I built NestArrival.<br/>Not as a business idea. As the thing I needed back then and didn't have.</p>
          <div class="founder-pillars">
            <div class="founder-pillar"><div class="founder-pillar-ic">✓</div><div class="founder-pillar-t">Every landlord is ID verified before they can list.</div></div>
            <div class="founder-pillar"><div class="founder-pillar-ic">✓</div><div class="founder-pillar-t">Every tenant is verified before they can contact an owner.</div></div>
            <div class="founder-pillar"><div class="founder-pillar-ic">🚫</div><div class="founder-pillar-t">No middlemen. No scams. No depending on a relative's contact number.</div></div>
          </div>
          <div class="founder-quote">Your money doesn't move until your feet do.</div>
          <p><strong>If you're moving to Canada — this was built for you.</strong></p>
          <p>If you have a room to rent in Brampton, Toronto, Surrey, Mississauga or Vancouver — we need you too. DM me directly.</p>
          <p>We're coming soon. And we're building this for 🇨🇦</p>
          <div class="founder-sign">
            With love,<br/>
            <strong>— The NestArrival Founder</strong><br/>
            <span style="font-size:13px;color:var(--ink2);opacity:.75">→ nestarrival.com</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ══════════════════════════════
     TRUST SECTION
══════════════════════════════ -->
<section class="sec trust-bg" id="trust">
  <div class="sec-inner">
    <div class="reveal" style="margin-bottom:48px">
      <div class="sec-tag" style="color:rgba(0,201,184,.8)">Why NestArrival</div>
      <div class="sec-h light" style="color:#fff">Built on <em style="color:var(--teal-l)">trust</em>,<br>designed for people.</div>
    </div>

    <div class="trust-grid">
      <div class="trust-card reveal reveal-delay-1">
        <div class="tc-icon-wrap">✅</div>
        <div class="tc-title">100% Verified Users</div>
        <div class="tc-desc">Every owner and tenant completes identity verification before they can connect. No anonymous listings — ever.</div>
        <div class="tc-badge">🛡️ ID Checked</div>
      </div>
      <div class="trust-card reveal reveal-delay-2">
        <div class="tc-icon-wrap">🔒</div>
        <div class="tc-title">Pre-Launch Waitlist</div>
        <div class="tc-desc">Get early access to verified rooms before public launch. Sign up today and we'll notify you the moment listings go live in your city.</div>
        <div class="tc-badge">🚀 Early Access</div>
      </div>
      <div class="trust-card reveal reveal-delay-3">
        <div class="tc-icon-wrap">💬</div>
        <div class="tc-title">Direct Communication</div>
        <div class="tc-desc">Talk directly to owners or tenants — no broker relaying messages. Real conversations, real decisions, faster results.</div>
        <div class="tc-badge">📞 Owner–Tenant Direct</div>
      </div>
      <div class="trust-card reveal reveal-delay-4">
        <div class="tc-icon-wrap">🌍</div>
        <div class="tc-title">Built for Immigrants</div>
        <div class="tc-desc">We understand the anxiety of landing in a new country without a home. For immigrants, by immigrants — this platform was made for you.</div>
        <div class="tc-badge">✈️ By Immigrants</div>
      </div>
    </div>
  </div>
</section>

<!-- ══════════════════════════════
     PERSONA SPLIT
══════════════════════════════ -->
<section class="persona-section" id="personas">
  <div style="max-width:1280px;margin:0 auto">
    <div style="text-align:center;margin-bottom:48px" class="reveal">
      <div class="sec-tag" style="justify-content:center">Choose Your Path</div>
      <div class="sec-h" style="text-align:center">Built for <em>both sides</em> of renting</div>
    </div>
    <div class="persona-grid">
      <!-- TENANT -->
      <div class="persona-card tenant reveal reveal-delay-1">
        <div class="pc-tag">For Tenants</div>
        <div class="pc-h">Find your perfect home before you land</div>
        <div class="pc-p">Moving abroad? Browse real verified rooms before you board — built for immigrants who deserve a safe, scam-free home waiting when they land.</div>
        <div class="pc-perks">
          <div class="pc-perk"><div class="pc-perk-dot">✓</div>Browse verified rooms
          </div>
          <div class="pc-perk"><div class="pc-perk-dot">✓</div>Lock in your room before you fly</div>
          <div class="pc-perk"><div class="pc-perk-dot">✓</div>Direct chat with homeowners</div>
          <div class="pc-perk"><div class="pc-perk-dot">✓</div>Pay in any currency</div>
          <div class="pc-perk"><div class="pc-perk-dot">✓</div>Full refund if room doesn't match</div>
        </div>
        <button class="pc-cta" onclick="openModal('tenant')">
          Find a Home →
        </button>
      </div>

      <!-- OWNER -->
      <div class="persona-card owner reveal reveal-delay-2">
        <div class="pc-tag">For Owners</div>
        <div class="pc-h">List your space. Earn. No middlemen.</div>
        <div class="pc-p">List your room, basement, or apartment for free. Get connected to pre-verified tenants who are serious about renting — no time-wasters.</div>
        <div class="pc-perks">
          <div class="pc-perk"><div class="pc-perk-dot">✓</div>Free to list — always</div>
          <div class="pc-perk"><div class="pc-perk-dot">✓</div>Only verified tenants contact you</div>
          <div class="pc-perk"><div class="pc-perk-dot">✓</div>Set your own price and rules</div>
          <div class="pc-perk"><div class="pc-perk-dot">✓</div>Earn up to \$13,200/year</div>
          <div class="pc-perk"><div class="pc-perk-dot">✓</div>Full control — you choose tenants</div>
        </div>
        <button class="pc-cta" onclick="openModal('owner')">
          List Your Property →
        </button>
      </div>
    </div>
  </div>
</section>

<!-- ══════════════════════════════
     CHAT PREVIEW
══════════════════════════════ -->
<section class="chat-section" id="chat">
  <div class="chat-grid">
    <div class="reveal">
      <div class="sec-tag">Direct Connection</div>
      <div class="sec-h">Real conversations.<br><em>No middlemen.</em></div>
      <div class="sec-p" style="margin-bottom:28px">Once both parties are verified, you chat directly — in real time. Ask questions, negotiate terms, schedule a visit. Everything you need, right here.</div>

      <div style="display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;align-items:center;gap:12px;padding:14px 18px;background:var(--white);border-radius:var(--r);border:1px solid var(--border)">
          <div style="width:38px;height:38px;border-radius:10px;background:var(--teal-pale);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">🔒</div>
          <div><div style="font-size:13.5px;font-weight:700;color:var(--ink)">Private & Secure</div><div style="font-size:12.5px;color:var(--ink2)">All messages encrypted end-to-end</div></div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;padding:14px 18px;background:var(--white);border-radius:var(--r);border:1px solid var(--border)">
          <div style="width:38px;height:38px;border-radius:10px;background:var(--gold-pale);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">✅</div>
          <div><div style="font-size:13.5px;font-weight:700;color:var(--ink)">Verified Contacts Only</div><div style="font-size:12.5px;color:var(--ink2)">You only chat with ID-verified users</div></div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;padding:14px 18px;background:var(--white);border-radius:var(--r);border:1px solid var(--border)">
          <div style="width:38px;height:38px;border-radius:10px;background:#ECFDF5;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0">⚡</div>
          <div><div style="font-size:13.5px;font-weight:700;color:var(--ink)">Instant Connection</div><div style="font-size:12.5px;color:var(--ink2)">Average response time under 2 hours</div></div>
        </div>
      </div>
    </div>

    <!-- Chat window -->
    <div class="reveal reveal-delay-2">
      <div class="chat-window">
        <div class="chat-header">
          <div class="chat-av">🏠</div>
          <div class="chat-user-info">
            <div class="chat-user-name">Ranjit S. · Owner</div>
            <div class="chat-user-status">Online now</div>
          </div>
          <div class="chat-verified-badge">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
            Verified
          </div>
        </div>

        <div class="chat-msgs" id="chatMessages">
          <div class="chat-msg-wrap them">
            <div class="chat-msg-av">R</div>
            <div>
              <div class="chat-bubble">Hi! I saw your listing for the private room in Brampton. Is it still available?</div>
              <div class="chat-time">10:24 AM</div>
            </div>
          </div>
          <div class="chat-msg-wrap me">
            <div class="chat-msg-av" style="background:var(--gold)">P</div>
            <div>
              <div class="chat-bubble">Yes, it's available from the 1st! It's a private room with WiFi and laundry included. \$900/month.</div>
              <div class="chat-time">10:26 AM</div>
            </div>
          </div>
          <div class="chat-msg-wrap them">
            <div class="chat-msg-av">R</div>
            <div>
              <div class="chat-bubble">That sounds great! Can I schedule a video walkthrough this weekend?</div>
              <div class="chat-time">10:27 AM</div>
            </div>
          </div>
          <div class="chat-msg-wrap me">
            <div class="chat-msg-av" style="background:var(--gold)">P</div>
            <div>
              <div class="chat-bubble">Of course! Saturday at 2pm works for me. I'll send you the link. 😊</div>
              <div class="chat-time">10:28 AM</div>
            </div>
          </div>
          <div class="chat-msg-wrap them" id="typingWrap" style="display:none">
            <div class="chat-msg-av">R</div>
            <div>
              <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="chat-input-row">
          <input class="chat-inp" id="demoChat" placeholder="Type a message..." onkeydown="if(event.key==='Enter')sendDemoMsg()"/>
          <button class="chat-send" onclick="sendDemoMsg()">
            <svg viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>
      <div style="text-align:center;margin-top:14px;font-size:13px;color:var(--ink3)">✅ Both users are verified · 🔒 End-to-end encrypted chat</div>
    </div>
  </div>
</section>

<!-- ══════════════════════════════
     BOTTOM CTA
══════════════════════════════ -->
<section class="cta-section" id="cta">
  <div style="font-size:12px;font-weight:700;color:rgba(255,255,255,.45);letter-spacing:2px;text-transform:uppercase;margin-bottom:14px;position:relative;z-index:1">✦ For Immigrants · By Immigrants ✦</div>
  <div class="cta-h reveal">Start Renting <em>Smarter</em> Today</div>
  <div class="cta-sub reveal reveal-delay-1">Join thousands already on the NestArrival waitlist. Be the first to access verified rooms — before you even board the plane.</div>
  <div class="cta-btns reveal reveal-delay-2">
    <button class="cta-btn-white" onclick="scrollToWaitlist()">🔒 Join the Waitlist</button>
    <button class="cta-btn-outline" onclick="openModal('owner')">🏠 List Your Property</button>
  </div>
</section>

<!-- ══════════════════════════════
     PRE-LAUNCH WAITLIST
══════════════════════════════ -->
<section class="waitlist-sec" id="waitlist">
  <div class="wl-inner">
    <!-- Form state -->
    <div id="wl-form-state">
      <div class="wl-prelaunch-chip">🚀 Pre-Launch Waitlist</div>
      <h2 class="wl-h">Find your room.<br><em>Before you land.</em></h2>
      <p class="wl-sub">For immigrants, by immigrants. Join the waitlist and be the first to access verified rooms when we launch in your city — <strong style="color:rgba(255,255,255,.7)">🇨🇦 Canada &nbsp;·&nbsp; 🇺🇸 USA &nbsp;·&nbsp; 🇬🇧 UK &nbsp;·&nbsp; 🇦🇺 Australia &nbsp;·&nbsp; 🇳🇿 New Zealand</strong></p>

      <!-- Role toggle -->
      <form class='wl-form' id='wlForm' method='POST' name='reservation' onsubmit='return submitWaitlist(event)'>
        <input type="hidden" name="form-name" value="reservation"/>
        <input type="hidden" name="subject" value="🏠 New NestArrival Waitlist Signup"/>
        <input type="hidden" name="Role" id="wl-role-input" value="Tenant"/>
        <p style="display:none"><label>Don't fill this out: <input name="bot-field"/></label></p>
        <div class="wl-role-toggle">
          <button type="button" class="wlt-btn active" id="wl-role-tenant" onclick="setWlRole('tenant')">✈️ I'm a Tenant</button>
          <button type="button" class="wlt-btn" id="wl-role-owner" onclick="setWlRole('owner')">🏠 I'm an Owner</button>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          <input class="wl-input" id="wl-name" name="Name" type="text" placeholder="Full name *" required/>
          <input class="wl-input" id="wl-phone" name="Phone" type="tel" placeholder="WhatsApp number"/>
        </div>
        <input class="wl-input" id="wl-email" name="Email" type="email" placeholder="Email address *" required/>

        <!-- Tenant fields -->
        <div id="wl-tenant-fields" style="display:flex;flex-direction:column;gap:12px">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
            <select class="wl-select" id="wl-from" name="Moving_From">
              <option value="">Moving from...</option>
              <option>India</option><option>Philippines</option><option>Nigeria</option>
              <option>Pakistan</option><option>Bangladesh</option><option>Sri Lanka</option>
              <option>Kenya</option><option>Ghana</option><option>Nepal</option>
              <option>UAE</option><option>Other</option>
            </select>
            <select class="wl-select" id="wl-to" name="Moving_To">
              <option value="">Moving to...</option>
              <option>Canada</option><option>USA</option>
              <option>United Kingdom</option><option>Australia</option>
              <option>New Zealand</option>
            </select>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
            <input class="wl-input" id="wl-city" name="Destination_City" type="text" placeholder="Destination city"/>
            <input class="wl-input" id="wl-movein" name="Move_in_Date" type="date" style="color:rgba(255,255,255,.5)"/>
          </div>
        </div>

        <!-- Owner fields -->
        <div id="wl-owner-fields" style="display:none;flex-direction:column;gap:12px">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
            <select class="wl-select" id="wl-prop-country" name="Property_Country">
              <option value="">Property country</option>
              <option>Canada</option><option>USA</option>
              <option>United Kingdom</option><option>Australia</option>
              <option>New Zealand</option>
            </select>
            <input class="wl-input" id="wl-prop-city" name="Property_City" type="text" placeholder="City / province"/>
          </div>
          <select class="wl-select" id="wl-space-type" name="Space_Type">
            <option value="">Type of space</option>
            <option>Private room</option><option>Master bedroom with ensuite</option>
            <option>Basement suite</option><option>Shared room</option>
            <option>Full apartment</option>
          </select>
        </div>

        <button type="submit" class="wl-submit">
          <span id="wl-btn-txt">Join the Waitlist →</span>
        </button>
      </form>

    </div>

    <!-- Success state -->
    <div class="wl-success" id="wl-success">
      <div class="wl-success-ring">🎉</div>
      <div class="wl-member-chip">✈️ Early Tenant #<span id="wl-member-num">0042</span></div>
      <h2 class="wl-h" style="margin-bottom:10px">You're registered! <em>Welcome aboard.</em></h2>
      <p style="font-size:15px;color:rgba(255,255,255,.6);line-height:1.72;margin-bottom:24px;max-width:460px;margin-left:auto;margin-right:auto">
        We've registered you as an <strong style="color:#fff">early tenant</strong>. As soon as we launch in your city, our team will verify your details and match you with the best available rooms — before anyone else gets access.
      </p>
      <div style="background:rgba(0,201,184,.08);border:1px solid rgba(0,201,184,.2);border-radius:16px;padding:22px;text-align:left;margin-bottom:24px;max-width:460px;margin-left:auto;margin-right:auto">
        <div style="font-size:11px;font-weight:800;color:rgba(255,255,255,.3);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:14px">What happens next</div>
        <div style="display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;gap:10px;align-items:flex-start"><div style="width:24px;height:24px;border-radius:50%;background:var(--teal);color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">1</div><div style="font-size:13.5px;color:rgba(255,255,255,.6);line-height:1.55">You're on our early tenant list — your spot is saved and your details are with our team</div></div>
          <div style="display:flex;gap:10px;align-items:flex-start"><div style="width:24px;height:24px;border-radius:50%;background:var(--teal);color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">2</div><div style="font-size:13.5px;color:rgba(255,255,255,.6);line-height:1.55">When we launch, we'll verify your profile and connect you directly with verified room owners in your city</div></div>
          <div style="display:flex;gap:10px;align-items:flex-start"><div style="width:24px;height:24px;border-radius:50%;background:var(--gold);color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">3</div><div style="font-size:13.5px;color:rgba(255,255,255,.6);line-height:1.55">You get first pick of verified rooms — before the public</div></div>
        </div>
      </div>
      <a href="https://wa.me/13659947905?text=Hi!+I+just+registered+as+an+early+tenant+on+NestArrival" target="_blank" style="display:inline-flex;align-items:center;gap:8px;background:#25D366;color:#fff;padding:13px 24px;border-radius:100px;font-size:14px;font-weight:700;text-decoration:none;margin-bottom:10px">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        Say hello on WhatsApp
      </a>
    </div>
  </div>
</section>

<!-- ══════════════════════════════
     FOOTER
══════════════════════════════ -->
<footer>
  <div class="footer-inner">
    <div class="footer-grid">
      <div>
        <div class="f-brand">Nest<span>Arrival</span></div>
        <div class="f-desc">For immigrants, by immigrants. Find your verified room before you land. Launching across Canada, USA, UK, Australia and New Zealand.</div>
        <div class="f-contact">
          <a href="mailto:support@nestarrival.com">support@nestarrival.com</a>
          <a href="https://wa.me/13659947905">WhatsApp: +1 365 994 7905</a>
        </div>
      </div>
      <div>
        <div class="f-col-h">For Tenants</div>
        <div class="f-col">
          <a onclick="openModal('tenant')">Find a Home</a>
          <a onclick="document.getElementById('verify').scrollIntoView({behavior:'smooth'})">Verification</a>
          <a onclick="document.getElementById('how').scrollIntoView({behavior:'smooth'})">How it works</a>
          <a href="mailto:support@nestarrival.com">Contact</a>
        </div>
      </div>
      <div>
        <div class="f-col-h">For Owners</div>
        <div class="f-col">
          <a onclick="openModal('owner')">List Property</a>
          <a onclick="document.getElementById('trust').scrollIntoView({behavior:'smooth'})">Why us</a>
          <a onclick="document.getElementById('chat').scrollIntoView({behavior:'smooth'})">How chat works</a>
        </div>
      </div>
      <div>
        <div class="f-col-h">Company</div>
        <div class="f-col">
          <a onclick="document.getElementById('trust').scrollIntoView({behavior:'smooth'})">About us</a>
          <a href="mailto:support@nestarrival.com">Contact</a>
          <a>Privacy Policy</a>
          <a>Terms of Service</a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="f-copy">© 2025 NestArrival · All rights reserved</div>
      <div class="f-tagline">"For immigrants. By immigrants."</div>
    </div>
  </div>
</footer>

<!-- ══════════════════════════════
     MODAL — TENANT / OWNER SIGNUP
══════════════════════════════ -->
<div class="overlay" id="signupOverlay" onclick="closeOverlayOutside(event)">
  <div class="modal-box" id="modalBox">
    <!-- Close -->
    <button class="modal-close" onclick="closeModal()">✕</button>

    <!-- Form state -->
    <div id="modal-form-state">
      <div class="modal-icon" id="modal-icon">✈️</div>
      <div class="modal-h" id="modal-h">Find Your Perfect Home</div>
      <div class="modal-p" id="modal-p">Join the NestArrival pre-launch waitlist — verify your identity and be the first to access verified rooms in your city.</div>

      <form id='signupForm' method='POST' name='signup' onsubmit='return submitSignup(event)'>
        <input type="hidden" name="form-name" value="signup"/>
        <input type="hidden" name="subject" value="🏠 New NestArrival Signup"/>
        <input type="hidden" name="Role" id="m-role-input" value="Tenant"/>
        <p style="display:none"><label>Don't fill this out: <input name="bot-field"/></label></p>

        <!-- Role toggle inside modal -->
        <div style="display:flex;background:var(--sand);border-radius:100px;padding:5px;margin-bottom:24px;border:1px solid var(--border)">
          <button type="button" class="pt-btn" id="modal-pt-tenant" style="flex:1;padding:11px 20px;border-radius:100px;font-size:14px;font-weight:600;border:none;cursor:pointer;transition:all .28s;font-family:inherit;color:var(--ink2);background:transparent" onclick="setModalRole('tenant')">✈️ I'm a Tenant</button>
          <button type="button" class="pt-btn" id="modal-pt-owner" style="flex:1;padding:11px 20px;border-radius:100px;font-size:14px;font-weight:600;border:none;cursor:pointer;transition:all .28s;font-family:inherit;color:var(--ink2);background:transparent" onclick="setModalRole('owner')">🏠 I'm an Owner</button>
        </div>

        <div class="form-field">
          <label class="form-label">Full Name *</label>
          <input class="form-input" id="m-name" name="Name" type="text" placeholder="Your full legal name" required/>
        </div>
        <div class="form-row">
          <div class="form-field">
            <label class="form-label">Email *</label>
            <input class="form-input" id="m-email" name="Email" type="email" placeholder="you@email.com" required/>
          </div>
          <div class="form-field">
            <label class="form-label">WhatsApp</label>
            <input class="form-input" id="m-phone" name="Phone" type="tel" placeholder="+1 000 000 0000"/>
          </div>
        </div>

        <!-- Tenant fields -->
        <div id="m-tenant-fields">
          <div class="form-row">
            <div class="form-field">
              <label class="form-label">Moving from</label>
              <select class="form-select" id="m-from" name="Moving_From">
                <option value="">Country of origin</option>
                <option>India</option><option>Philippines</option><option>Nigeria</option>
                <option>Pakistan</option><option>Bangladesh</option><option>Sri Lanka</option>
                <option>Kenya</option><option>Ghana</option><option>Nepal</option>
                <option>UAE</option><option>Other</option>
              </select>
            </div>
            <div class="form-field">
              <label class="form-label">Destination city</label>
              <input class="form-input" id="m-city" name="Destination_City" type="text" placeholder="e.g. Brampton, London"/>
            </div>
          </div>
          <div class="form-row">
            <div class="form-field">
              <label class="form-label">Budget / month</label>
              <select class="form-select" id="m-budget" name="Budget">
                <option value="">Select range</option>
                <option>Under \$700</option><option>\$700–\$1,000</option>
                <option>\$1,000–\$1,500</option><option>\$1,500–\$2,000</option>
                <option>\$2,000+</option>
              </select>
            </div>
            <div class="form-field">
              <label class="form-label">Move-in date</label>
              <input class="form-input" id="m-movein" name="Move_in_Date" type="date"/>
            </div>
          </div>
        </div>

        <!-- Owner fields -->
        <div id="m-owner-fields" style="display:none">
          <div class="form-row">
            <div class="form-field">
              <label class="form-label">Property country</label>
              <select class="form-select" id="m-prop-country" name="Property_Country">
                <option value="">Select country</option>
                <option>Canada</option><option>USA</option>
                <option>United Kingdom</option><option>Australia</option>
                <option>New Zealand</option>
              </select>
            </div>
            <div class="form-field">
              <label class="form-label">City / province</label>
              <input class="form-input" id="m-prop-city" name="Property_City" type="text" placeholder="e.g. Brampton, Ontario"/>
            </div>
          </div>
          <div class="form-field">
            <label class="form-label">Type of space</label>
            <select class="form-select" id="m-space-type" name="Space_Type">
              <option value="">Select type</option>
              <option>Private room</option><option>Basement suite</option>
              <option>Shared room</option><option>Full apartment</option>
              <option>Family room</option>
            </select>
          </div>
        </div>

        <button type="submit" class="modal-submit">
          <span id="modal-submit-text">Join the Waitlist →</span>
        </button>
        <div class="modal-note">By joining you agree our platform is pre-launch · support@nestarrival.com</div>
      </form>
    </div>

    <!-- Success state -->
    <div id="modal-success-state" style="display:none;animation:popIn .4s ease">
      <div class="modal-success">
        <div class="success-ring">🎉</div>
        <div class="modal-h">You're registered!</div>
        <div class="modal-p">We've received your details and will be in touch within 24 hours. Want a faster reply? Ping us on WhatsApp.</div>
        <button onclick="window.open('https://wa.me/13659947905?text=Hi!+I+just+registered+on+NestArrival','_blank','noopener,noreferrer')" style="display:flex;align-items:center;justify-content:center;gap:10px;background:#25D366;color:#fff;padding:14px 22px;border-radius:14px;font-size:14px;font-weight:700;margin-bottom:16px;border:none;cursor:pointer;width:100%;font-family:inherit">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
          WhatsApp: +1 365 994 7905
        </button>
        <button onclick="closeModal()" style="width:100%;background:transparent;color:var(--ink2);border:1.5px solid var(--border2);padding:13px;border-radius:14px;font-size:14px;font-weight:600;cursor:pointer;font-family:inherit;transition:all .2s">← Back to site</button>
      </div>
    </div>
  </div>
</div>

<!-- ══════════════════════════════
     JAVASCRIPT
══════════════════════════════ -->
`;
const rawJS = `
/* ── SCROLL REVEAL ── */
const revealObs=new IntersectionObserver((entries)=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');}});
},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.reveal').forEach(el=>revealObs.observe(el));

/* ── NAV SCROLL ── */
window.addEventListener('scroll',()=>{
  document.getElementById('mainNav').classList.toggle('scrolled',window.scrollY>20);
},{ passive:true });

/* ── HERO PERSONA TOGGLE ── */
function setPersona(role){
  document.getElementById('pt-tenant').classList.toggle('active',role==='tenant');
  document.getElementById('pt-owner').classList.toggle('active',role==='owner');
  const ctas=document.getElementById('heroCtas');
  if(role==='tenant'){
    ctas.innerHTML=\`<button class="btn-primary" onclick="openModal('tenant')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>Find a Home</button><button class="btn-secondary" onclick="document.getElementById('verify').scrollIntoView({behavior:'smooth'})">See How It Works →</button>\`;
  } else {
    ctas.innerHTML=\`<button class="btn-primary" onclick="openModal('owner')">🏠 List My Property</button><button class="btn-secondary" onclick="document.getElementById('how').scrollIntoView({behavior:'smooth'})">How Listing Works →</button>\`;
  }
}

/* ── LOCATION SEARCH ── */
function setLocation(loc){
  document.getElementById('locationSearch').value=loc;
  document.getElementById('locationSearch').focus();
}
function handleSearch(){
  const loc=document.getElementById('locationSearch').value.trim();
  if(!loc)return;
  // Scroll to personas and open modal
  document.getElementById('personas').scrollIntoView({behavior:'smooth'});
}
function scrollToTop(){document.getElementById('top').scrollIntoView({behavior:'smooth'});}

/* ── VERIFICATION CARDS ── */
function toggleVerify(card){
  card.classList.toggle('active');
}

/* ── HOW IT WORKS FLOW SWITCH ── */
function switchFlow(role,btn){
  document.querySelectorAll('.how-tab').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.how-flow').forEach(f=>f.classList.remove('active'));
  document.getElementById('flow-'+role).classList.add('active');
}

/* ── MODAL ── */
let currentRole='tenant';
function openModal(role){
  currentRole=role||'tenant';
  setModalRole(currentRole);
  document.getElementById('modal-form-state').style.display='block';
  document.getElementById('modal-success-state').style.display='none';
  document.getElementById('signupOverlay').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeModal(){
  document.getElementById('signupOverlay').classList.remove('open');
  document.body.style.overflow='';
}
function closeOverlayOutside(e){if(e.target===document.getElementById('signupOverlay'))closeModal();}
function setModalRole(role){
  currentRole=role;
  const isTenant=role==='tenant';
  // update toggle styles
  const t=document.getElementById('modal-pt-tenant');
  const o=document.getElementById('modal-pt-owner');
  if(t&&o){
    t.style.background=isTenant?'var(--white)':'transparent';
    t.style.color=isTenant?'var(--ink)':'var(--ink2)';
    t.style.boxShadow=isTenant?'var(--shadow-sm)':'none';
    o.style.background=!isTenant?'var(--white)':'transparent';
    o.style.color=!isTenant?'var(--ink)':'var(--ink2)';
    o.style.boxShadow=!isTenant?'var(--shadow-sm)':'none';
  }
  document.getElementById('modal-icon').textContent=isTenant?'✈️':'🏠';
  document.getElementById('modal-h').textContent=isTenant?'Find Your Perfect Home':'List Your Property';
  document.getElementById('modal-p').textContent=isTenant?'Join the NestArrival pre-launch waitlist — verify your identity and be the first to access verified rooms in your city.':'List your space for free and connect directly with pre-verified tenants. No brokers, no middlemen.';
  document.getElementById('modal-submit-text').textContent=isTenant?'Join the Waitlist →':'Join Owner Waitlist — Free →';
  document.getElementById('m-tenant-fields').style.display=isTenant?'block':'none';
  document.getElementById('m-owner-fields').style.display=!isTenant?'block':'none';
}
async function submitSignup(event){
  if(event)event.preventDefault();
  const form=document.getElementById('signupForm');
  const name=document.getElementById('m-name').value.trim();
  const email=document.getElementById('m-email').value.trim();
  if(!name){document.getElementById('m-name').focus();return false;}
  if(!email||!email.includes('@')){document.getElementById('m-email').focus();return false;}
  const roleLabel=currentRole==='tenant'?'Tenant':'Owner';
  document.getElementById('m-role-input').value=roleLabel;
  const subj=form.querySelector('input[name="subject"]');
  if(subj)subj.value=\`🏠 New NestArrival \${roleLabel} — \${name}\`;
  const btn=form.querySelector('.modal-submit');
  const origTxt=document.getElementById('modal-submit-text').textContent;
  btn.disabled=true;document.getElementById('modal-submit-text').textContent='Sending…';
  try{
    const fd=new FormData(form);
    fd.append('Timestamp',new Date().toLocaleString());
    fd.append('Recipient','support@nestarrival.com');
    await fetch('/',{
      method:'POST',
      headers:{'Content-Type':'application/x-www-form-urlencoded'},
      body:new URLSearchParams(fd).toString()
    });
  }catch(e){}
  btn.disabled=false;document.getElementById('modal-submit-text').textContent=origTxt;
  document.getElementById('modal-form-state').style.display='none';
  document.getElementById('modal-success-state').style.display='block';
  return false;
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});

/* ── DEMO CHAT ── */
const chatResponses=[
  'Perfect! Saturday 2pm works great. Looking forward to it! 🙌',
  'Of course! The room is very quiet and the neighbourhood is safe.',
  'Yes, the lease is month-to-month with 60 days notice.',
  'Utilities are included — WiFi, water, heating. Just bring yourself! 😊',
  'I can be flexible on the price if you sign for 6 months.',
];
let chatIdx=0;
function sendDemoMsg(){
  const inp=document.getElementById('demoChat');
  const msg=inp.value.trim();
  if(!msg)return;
  inp.value='';
  const msgs=document.getElementById('chatMessages');
  // User message
  const userWrap=document.createElement('div');
  userWrap.className='chat-msg-wrap them';
  userWrap.style.animation='chatIn .4s ease';
  userWrap.innerHTML=\`<div class="chat-msg-av">U</div><div><div class="chat-bubble">\${escHtml(msg)}</div><div class="chat-time">Just now</div></div>\`;
  msgs.appendChild(userWrap);
  // Typing
  const typingWrap=document.getElementById('typingWrap');
  typingWrap.style.display='flex';
  msgs.scrollTop=msgs.scrollHeight;
  // Response
  setTimeout(()=>{
    typingWrap.style.display='none';
    const rep=chatResponses[chatIdx%chatResponses.length];chatIdx++;
    const repWrap=document.createElement('div');
    repWrap.className='chat-msg-wrap me';
    repWrap.style.animation='chatIn .4s ease';
    repWrap.innerHTML=\`<div class="chat-msg-av" style="background:var(--gold)">P</div><div><div class="chat-bubble">\${rep}</div><div class="chat-time">Just now</div></div>\`;
    msgs.appendChild(repWrap);
    msgs.scrollTop=msgs.scrollHeight;
  },1400);
  msgs.scrollTop=msgs.scrollHeight;
}
function escHtml(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}

/* ── SCROLL TO WAITLIST ── */
function scrollToWaitlist(){
  document.getElementById('waitlist').scrollIntoView({behavior:'smooth'});
}

/* ── COUNTDOWN TIMER ── */
(function initCountdown(){
  const launch=new Date();
  launch.setDate(launch.getDate()+89);
  function tick(){
    const diff=launch-new Date();
    if(diff<=0)return;
    const d=Math.floor(diff/864e5);
    const h=Math.floor((diff%864e5)/36e5);
    const m=Math.floor((diff%36e5)/6e4);
    const s=Math.floor((diff%6e4)/1e3);
    const f=n=>String(n).padStart(2,'0');
    const cd=document.getElementById('cd-d');const ch=document.getElementById('cd-h');
    const cm=document.getElementById('cd-m');const cs=document.getElementById('cd-s');
    if(cd)cd.textContent=f(d);if(ch)ch.textContent=f(h);
    if(cm)cm.textContent=f(m);if(cs)cs.textContent=f(s);
  }
  tick();setInterval(tick,1000);
})();

/* ── WAITLIST ROLE TOGGLE ── */
function setWlRole(role){
  const isTenant=role==='tenant';
  document.getElementById('wl-role-tenant').classList.toggle('active',isTenant);
  document.getElementById('wl-role-owner').classList.toggle('active',!isTenant);
  document.getElementById('wl-tenant-fields').style.display=isTenant?'flex':'none';
  document.getElementById('wl-owner-fields').style.display=!isTenant?'flex':'none';
  document.getElementById('wl-btn-txt').textContent=isTenant?'Join the Waitlist →':'Join Owner Waitlist →';
}

/* ── WAITLIST SUBMIT ── */
function getMemberNum(){
  try{let n=parseInt(localStorage.getItem('na_mc')||'4891');n+=Math.floor(Math.random()*3)+1;localStorage.setItem('na_mc',String(n));return String(n).padStart(4,'0');}catch(e){return'5014';}
}
async function submitWaitlist(event){
  if(event)event.preventDefault();
  const form=document.getElementById('wlForm');
  const name=document.getElementById('wl-name').value.trim();
  const email=document.getElementById('wl-email').value.trim();
  if(!name){document.getElementById('wl-name').style.borderColor='var(--coral)';document.getElementById('wl-name').focus();return false;}
  if(!email||!email.includes('@')){document.getElementById('wl-email').style.borderColor='var(--coral)';document.getElementById('wl-email').focus();return false;}
  const isOwner=document.getElementById('wl-role-owner').classList.contains('active');
  const roleLabel=isOwner?'Owner':'Tenant';
  document.getElementById('wl-role-input').value=roleLabel;
  const subj=form.querySelector('input[name="subject"]');
  if(subj)subj.value=\`🏠 New NestArrival \${roleLabel} Waitlist — \${name}\`;
  // Show loading on button
  const btn=form.querySelector('.wl-submit');
  const origTxt=document.getElementById('wl-btn-txt').textContent;
  btn.disabled=true;document.getElementById('wl-btn-txt').textContent='Sending…';
  try{
    const fd=new FormData(form);
    fd.append('Timestamp',new Date().toLocaleString());
    fd.append('Recipient','support@nestarrival.com');
    await fetch('/',{
      method:'POST',
      headers:{'Content-Type':'application/x-www-form-urlencoded'},
      body:new URLSearchParams(fd).toString()
    });
  }catch(e){}
  btn.disabled=false;document.getElementById('wl-btn-txt').textContent=origTxt;
  const mnEl=document.getElementById('wl-member-num');if(mnEl)mnEl.textContent=getMemberNum();
  const confirmEl=document.getElementById('wl-confirm-email');if(confirmEl)confirmEl.textContent=email;
  document.getElementById('wl-form-state').style.display='none';
  const suc=document.getElementById('wl-success');suc.classList.add('show');
  document.getElementById('waitlist').scrollIntoView({behavior:'smooth'});
  return false;
}

/* ── PERSONA TOGGLE ── */
function setPersona(role){
  document.getElementById('pt-tenant').classList.toggle('active',role==='tenant');
  document.getElementById('pt-owner').classList.toggle('active',role==='owner');
  const ctas=document.getElementById('heroCtas');
  if(role==='tenant'){
    ctas.innerHTML=\`<button class="btn-primary" onclick="scrollToWaitlist()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>Join the Waitlist</button><button class="btn-secondary" onclick="document.getElementById('verify').scrollIntoView({behavior:'smooth'})">See How It Works →</button>\`;
  } else {
    ctas.innerHTML=\`<button class="btn-primary" onclick="openModal('owner')">🏠 List My Property Free</button><button class="btn-secondary" onclick="document.getElementById('how').scrollIntoView({behavior:'smooth'})">How Listing Works →</button>\`;
  }
}

const sections=['verify','how','trust','chat','cta'];
const navLinks=document.querySelectorAll('.nav-link');
window.addEventListener('scroll',()=>{
  let current='';
  sections.forEach(id=>{
    const el=document.getElementById(id);
    if(el&&window.scrollY>=el.offsetTop-120)current=id;
  });
  navLinks.forEach(a=>{
    a.style.color=a.getAttribute('href')==='#'+current?'var(--teal)':'';
    a.style.background=a.getAttribute('href')==='#'+current?'var(--teal-pale)':'';
  });
},{passive:true});
`;

export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Setup global functions for the HTML's onclick handlers
    window.openModal = (role) => {
      if (role === 'owner') {
        navigate('/list-property');
      } else {
        navigate('/search');
      }
    };
    window.scrollToWaitlist = () => {
      const wl = document.getElementById('waitlist');
      if (wl) wl.scrollIntoView({behavior:'smooth'});
    };
    window.scrollToTop = () => {
      const t = document.getElementById('top');
      if (t) t.scrollIntoView({behavior:'smooth'});
    };
    
    // Inject the script
    const scriptEl = document.createElement('script');
    scriptEl.innerHTML = `(() => { 
      ${rawJS} 
      
      // Export functions needed by inline onclick handlers
      window.setPersona = setPersona;
      window.setLocation = setLocation;
      window.handleSearch = handleSearch;
      window.toggleVerify = toggleVerify;
      window.switchFlow = switchFlow;
      window.closeModal = closeModal;
      window.closeOverlayOutside = closeOverlayOutside;
      window.setModalRole = setModalRole;
      window.submitSignup = submitSignup;
      window.sendDemoMsg = sendDemoMsg;
      window.setWlRole = setWlRole;
      window.submitWaitlist = submitWaitlist;
    })();`;
    document.body.appendChild(scriptEl);

    return () => {
      if (document.body.contains(scriptEl)) {
        document.body.removeChild(scriptEl);
      }
      delete window.openModal;
      delete window.scrollToWaitlist;
      delete window.scrollToTop;
      delete window.setPersona;
      delete window.setLocation;
      delete window.handleSearch;
      delete window.toggleVerify;
      delete window.switchFlow;
      delete window.closeModal;
      delete window.closeOverlayOutside;
      delete window.setModalRole;
      delete window.submitSignup;
      delete window.sendDemoMsg;
      delete window.setWlRole;
      delete window.submitWaitlist;
    };
  }, [navigate, location]);

  return (
    <div dangerouslySetInnerHTML={{ __html: rawHTML }} className="home-container" />
  );
}
