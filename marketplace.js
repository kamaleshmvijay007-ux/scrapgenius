// ScrapGenius — Step 3: 4-Angle Marketplace Community, Quality Scoring & Weekly Auction
// Features:
//  - 4-side angle showcase posts (Front, Back, Left, Right) + optional Selling Tag (FOR SALE / Showcase)
//  - Transparent 100-pt Quality Score formula (Angles + Accountability + Verified + Community)
//  - Likes, Shares, and inline Comments directly under every post
//  - Weekly Auction (Sunday 8:00 PM IST countdown): Paid users (Pro/Master) can bid, Free users watch!
// NOTE: Local browser demo persistence until Backend Step 4 connects multi-user DB & escrow payments.

window.SG_MARKET = (function () {
  const MKT_KEY = 'scrapgenius_market_v1';
  const AUCTION_KEY = 'scrapgenius_auction_v1';

  const SEED_POSTS = [
    {
      id: 'mkt_seed_1',
      title: 'Solar-Lit Hanging Bottle Planter Set (3 pcs)',
      desc: 'Cleanly cut 1L PET bottles with rounded heat-sealed rims, jute hangers & glowing solar lights. Perfect for balconies!',
      seller: 'Anitha M.',
      area: 'T. Nagar, Chennai',
      emoji: '🌱',
      photoUrl: './assets/showcase-bottle-planter.jpg',
      forSale: true,
      priceInr: 240,
      condition: 'Newly Made',
      verifiedBuild: true,
      sellerTrust: 88,
      angles: {
        front: { label: 'Front', color: '#1F7A54', note: 'Main hanging pot view & plant pocket', photoUrl: './assets/showcase-bottle-planter.jpg' },
        back: { label: 'Back', color: '#256B4E', note: 'Double-knot rope anchor & flat wall side' },
        left: { label: 'Left', color: '#2B7BB9', note: 'Rounded rim & smooth vent cut (±2 mm)' },
        right: { label: 'Right', color: '#C87F0B', note: 'Bottom drainage hole & water drip saucer' }
      },
      likes: 48,
      shares: 21,
      comments: [
        { author: 'Karthik', text: '4 side finishing romba neat-ah irukku! Balcony-ku super.', time: '2h ago' }
      ],
      createdAt: 'Today • 11:20 AM',
      isSeed: true
    },
    {
      id: 'mkt_seed_2',
      title: 'Upcycled Old Cycle Rim Herb Shelf',
      desc: 'Rust-cleaned bicycle wheel converted into a sturdy wall-mounted kitchen spice & herb organizer.',
      seller: 'Ramesh K.',
      area: 'RS Puram, Coimbatore',
      emoji: '🚲',
      photoUrl: './assets/showcase-cycle-shelf.jpg',
      forSale: true,
      priceInr: 850,
      condition: 'Upcycled Strong',
      verifiedBuild: true,
      sellerTrust: 92,
      angles: {
        front: { label: 'Front', color: '#2B7BB9', note: 'Full wheel symmetry with 3 wood shelves', photoUrl: './assets/showcase-cycle-shelf.jpg' },
        back: { label: 'Back', color: '#1E5A8A', note: '2 heavy-duty steel wall brackets' },
        left: { label: 'Left', color: '#1F7A54', note: 'Load-tested plank joint (4 kg safe)' },
        right: { label: 'Right', color: '#D9533D', note: 'Rust-free matte coat & rim cap seal' }
      },
      likes: 64,
      shares: 29,
      comments: [
        { author: 'Priya S.', text: 'Back bracket closeup kaattinadhu romba nambikkaiya irukku!', time: '5h ago' }
      ],
      createdAt: 'Yesterday • 4:10 PM',
      isSeed: true
    },
    {
      id: 'mkt_seed_3',
      title: 'Modular Origami Desk Caddy (Scrap Paper)',
      desc: 'Built purely from old exam papers & cereal box board with zero glue waste. Showcase idea for students!',
      seller: 'Meena R.',
      area: 'Madurai',
      emoji: '📄',
      photoUrl: './assets/showcase-paper-caddy.jpg',
      forSale: false,
      priceInr: 0,
      condition: 'Handmade Showcase',
      verifiedBuild: true,
      sellerTrust: 78,
      angles: {
        front: { label: 'Front', color: '#E09119', note: '5 pen & note compartments', photoUrl: './assets/showcase-paper-caddy.jpg' },
        back: { label: 'Back', color: '#C87F0B', note: 'Interlocking cardboard spine support' },
        left: { label: 'Left', color: '#1F7A54', note: 'Fold-locked corner edge' },
        right: { label: 'Right', color: '#2B7BB9', note: 'Water-resistant clear tape trim' }
      },
      likes: 31,
      shares: 14,
      comments: [],
      createdAt: '2 days ago',
      isSeed: true
    },
    {
      id: 'mkt_seed_4',
      title: 'Patchwork Upcycled Denim Everyday Tote Bag',
      desc: 'Old jeans turned into a heavy-duty multi-pocket tote with contrast stitching & braided cotton straps.',
      seller: 'Divya P.',
      area: 'Velachery, Chennai',
      emoji: '👜',
      photoUrl: './assets/showcase-denim-tote.jpg',
      forSale: true,
      priceInr: 590,
      condition: 'Handmade New',
      verifiedBuild: true,
      sellerTrust: 90,
      angles: {
        front: { label: 'Front', color: '#2B5B84', note: '5 usable denim pockets & leaf patch', photoUrl: './assets/showcase-denim-tote.jpg' },
        back: { label: 'Back', color: '#1E4363', note: 'Double-stitched gusset & smooth lining' },
        left: { label: 'Left', color: '#1F7A54', note: 'Reinforced strap ring anchor' },
        right: { label: 'Right', color: '#C87F0B', note: 'Side bottle sleeve pocket' }
      },
      likes: 57,
      shares: 26,
      comments: [
        { author: 'Sneha', text: 'College use-ku semma strong & trendy! Booking soon.', time: '3h ago' }
      ],
      createdAt: 'Today • 9:05 AM',
      isSeed: true
    },
    {
      id: 'mkt_seed_5',
      title: 'Glass Bulb Hanging Moss Terrarium Pair',
      desc: 'Burnt-out glass bulbs transformed into self-contained mini moss terrariums on hand-bent copper stands.',
      seller: 'Arjun V.',
      area: 'Indiranagar, Bengaluru',
      emoji: '💡',
      photoUrl: './assets/showcase-bulb-terrarium.jpg',
      forSale: true,
      priceInr: 380,
      condition: 'Ready to Gift',
      verifiedBuild: true,
      sellerTrust: 86,
      angles: {
        front: { label: 'Front', color: '#2A7B64', note: 'Live moss & pebble layer clarity', photoUrl: './assets/showcase-bulb-terrarium.jpg' },
        back: { label: 'Back', color: '#1D5948', note: 'Balanced copper stand curve' },
        left: { label: 'Left', color: '#C87F0B', note: 'Sealed brass cap rim finish' },
        right: { label: 'Right', color: '#2B7BB9', note: 'Micro-fern mist droplet view' }
      },
      likes: 43,
      shares: 19,
      comments: [
        { author: 'Nandhini', text: 'Office desk gift-ku romba azhaga irukku!', time: '6h ago' }
      ],
      createdAt: 'Yesterday • 7:45 PM',
      isSeed: true
    }
  ];

  const DEFAULT_AUCTION = {
    id: 'auc_week_current',
    title: 'Handcrafted Rooftop Mini-Garden Pallet Kit (4-Angle Verified)',
    seller: 'Ramesh K. (Eco Champion)',
    area: 'Coimbatore',
    emoji: '🏆',
    photoUrl: './assets/showcase-pallet-garden.jpg',
    startBid: 450,
    minStep: 20,
    currentBid: 530,
    highestBidder: 'Divya P.',
    likes: 72,
    shares: 34,
    bids: [
      { bidder: 'Suresh', amount: 470, time: 'Sun 9:10 AM' },
      { bidder: 'Kavya', amount: 500, time: 'Sun 1:40 PM' },
      { bidder: 'Divya P.', amount: 530, time: 'Today 10:15 AM' }
    ],
    angles: {
      front: { label: 'Front', color: '#1F7A54', note: 'Main cedar-sealed pallet planter box', photoUrl: './assets/showcase-pallet-garden.jpg' },
      back: { label: 'Back', color: '#155A3D', note: 'Reinforced cross-brace & drainage mesh' },
      left: { label: 'Left', color: '#2B7BB9', note: 'Rounded sanded side handles' },
      right: { label: 'Right', color: '#C87F0B', note: 'Elevated anti-damp legs (6 cm)' }
    }
  };

  function loadJson(key, fb) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || 'null');
      return v === null ? fb : v;
    } catch (_) { return fb; }
  }
  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  let data = loadJson(MKT_KEY, { posts: [], likedByMe: {}, sharedByMe: {}, orders: [] });
  if (!Array.isArray(data.posts)) data.posts = [];
  if (!data.likedByMe) data.likedByMe = {};
  if (!data.sharedByMe) data.sharedByMe = {};
  if (!Array.isArray(data.orders)) data.orders = [];

  let auction = loadJson(AUCTION_KEY, DEFAULT_AUCTION);
  if (!auction || !Array.isArray(auction.bids)) auction = DEFAULT_AUCTION;
  if (!auction.photoUrl) auction.photoUrl = DEFAULT_AUCTION.photoUrl;
  if (auction.angles && auction.angles.front && !auction.angles.front.photoUrl) {
    auction.angles.front.photoUrl = DEFAULT_AUCTION.photoUrl;
  }
  if (!auction.likes) auction.likes = DEFAULT_AUCTION.likes;
  if (!auction.shares) auction.shares = DEFAULT_AUCTION.shares;

  function persist() {
    saveJson(MKT_KEY, data);
    saveJson(AUCTION_KEY, auction);
  }

  // Transparent 0-100 Marketplace Quality Score Formula
  function computeQualityScore(post) {
    const anglesObj = post.angles || {};
    const angleCount = ['front', 'back', 'left', 'right'].filter((k) => Boolean(anglesObj[k])).length;
    const anglePts = angleCount * 10; // max 40
    const trustPts = Math.round((Math.min(100, Math.max(0, Number(post.sellerTrust || 50))) / 100) * 25); // max 25
    const verifiedPts = post.verifiedBuild ? 15 : 0; // max 15
    const engagementPts = Math.min(20, (Number(post.likes || 0) * 2) + (Number(post.shares || 0) * 3)); // max 20
    const total = Math.min(100, anglePts + trustPts + verifiedPts + engagementPts);
    const grade = total >= 85 ? 'A+' : total >= 70 ? 'A' : total >= 50 ? 'B' : 'C';
    return { total, grade, angleCount, anglePts, trustPts, verifiedPts, engagementPts };
  }

  function getPosts(filter = 'all') {
    const all = [...data.posts, ...SEED_POSTS];
    let list = all;
    if (filter === 'sale') list = all.filter((p) => p.forSale);
    else if (filter === 'showcase') list = all.filter((p) => !p.forSale);
    else if (filter === 'top') list = all.slice().sort((a, b) => computeQualityScore(b).total - computeQualityScore(a).total);
    return list;
  }

  function addPost({ title, desc, seller, area, emoji, forSale, priceInr, condition, verifiedBuild, sellerTrust, angles }) {
    const post = {
      id: 'mkt_' + Date.now().toString(36),
      title: String(title || 'Upcycled Creation').trim().slice(0, 80),
      desc: String(desc || '').trim().slice(0, 260),
      seller: String(seller || 'You').trim().slice(0, 40),
      area: String(area || 'My Street').trim().slice(0, 50),
      emoji: emoji || '♻️',
      forSale: Boolean(forSale),
      priceInr: forSale ? Math.max(0, Math.round(Number(priceInr || 0))) : 0,
      condition: condition || 'Upcycled',
      verifiedBuild: Boolean(verifiedBuild),
      sellerTrust: Number(sellerTrust || 50),
      angles: angles || {},
      likes: 0,
      shares: 0,
      comments: [],
      createdAt: 'Just now',
      isMine: true
    };
    data.posts.unshift(post);
    if (data.posts.length > 40) data.posts = data.posts.slice(0, 40);
    persist();
    return post;
  }

  function findPost(id) {
    return data.posts.find((p) => p.id === id) || SEED_POSTS.find((p) => p.id === id) || null;
  }

  function toggleLike(postId) {
    const p = findPost(postId);
    if (!p) return { liked: false, count: 0 };
    const was = Boolean(data.likedByMe[postId]);
    if (was) {
      delete data.likedByMe[postId];
      p.likes = Math.max(0, (p.likes || 0) - 1);
    } else {
      data.likedByMe[postId] = true;
      p.likes = (p.likes || 0) + 1;
    }
    persist();
    return { liked: !was, count: p.likes };
  }

  function hasLiked(postId) {
    return Boolean(data.likedByMe[postId]);
  }

  function recordShare(postId) {
    const p = findPost(postId);
    if (!p) return 0;
    p.shares = (p.shares || 0) + 1;
    data.sharedByMe[postId] = true;
    persist();
    return p.shares;
  }

  function addComment(postId, author, text) {
    const p = findPost(postId);
    const clean = String(text || '').trim().slice(0, 200);
    if (!p || !clean) return null;
    const c = { author: String(author || 'You').slice(0, 32), text: clean, time: 'Just now' };
    if (!Array.isArray(p.comments)) p.comments = [];
    p.comments.push(c);
    persist();
    return c;
  }

  function reserveItem(postId, buyerName) {
    const p = findPost(postId);
    if (!p || !p.forSale) return null;
    const order = {
      id: 'ord_' + Date.now().toString(36),
      postId,
      title: p.title,
      priceInr: p.priceInr,
      buyer: buyerName || 'Guest',
      seller: p.seller,
      time: new Date().toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
    };
    data.orders.unshift(order);
    persist();
    return order;
  }

  // Weekly Auction Countdown (next Sunday 8:00 PM IST / 14:30 UTC)
  function getNextAuctionCloseMs(nowMs = Date.now()) {
    const now = new Date(nowMs);
    const target = new Date(nowMs);
    const day = target.getUTCDay(); // 0 = Sun
    let daysUntilSun = (7 - day) % 7;
    target.setUTCDate(target.getUTCDate() + daysUntilSun);
    target.setUTCHours(14, 30, 0, 0); // 8:00 PM IST
    if (target.getTime() <= now.getTime()) {
      target.setUTCDate(target.getUTCDate() + 7);
    }
    return target.getTime();
  }

  function formatCountdown(msLeft) {
    const s = Math.max(0, Math.floor(msLeft / 1000));
    const d = Math.floor(s / 86400);
    const h = Math.floor((s % 86400) / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${d}d ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}m ${String(sec).padStart(2, '0')}s`;
  }

  function getAuction() {
    const endsAt = getNextAuctionCloseMs();
    return {
      ...auction,
      endsAt,
      msLeft: Math.max(0, endsAt - Date.now()),
      countdown: formatCountdown(endsAt - Date.now()),
      minNextBid: Number(auction.currentBid) + Number(auction.minStep || 20)
    };
  }

  function placeBid({ bidder, amount, isPaid }) {
    if (!isPaid) {
      return { ok: false, reason: 'paywall', error: 'Weekly Auction bidding is for Pro & Master subscribers. Free users can watch live!' };
    }
    const amt = Math.round(Number(amount || 0));
    const minReq = Number(auction.currentBid) + Number(auction.minStep || 20);
    if (amt < minReq) {
      return { ok: false, reason: 'low_bid', error: `Minimum bid is ₹${minReq} (current ₹${auction.currentBid} + ₹${auction.minStep}).` };
    }
    auction.currentBid = amt;
    auction.highestBidder = String(bidder || 'Eco Member').slice(0, 32);
    auction.bids.push({
      bidder: auction.highestBidder,
      amount: amt,
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
    });
    if (auction.bids.length > 20) auction.bids = auction.bids.slice(-20);
    persist();
    return { ok: true, auction: getAuction() };
  }

  function makeAngleCardSvg(title, note, color) {
    const safeT = String(title || '').replace(/[<>&]/g, '');
    const safeN = String(note || '').replace(/[<>&]/g, '');
    return `<svg viewBox="0 0 320 200" class="angle-demo-svg" role="img" aria-label="${safeT}">
      <rect width="320" height="200" rx="14" fill="${color}"/>
      <rect x="14" y="14" width="292" height="172" rx="10" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.45)" stroke-dasharray="6 4" stroke-width="2"/>
      <text x="160" y="76" text-anchor="middle" font-size="14" font-weight="800" fill="#FFE082">4-ANGLE DEMO VIEW</text>
      <text x="160" y="108" text-anchor="middle" font-size="24" font-weight="800" fill="#FFFFFF">${safeT.toUpperCase()}</text>
      <text x="160" y="140" text-anchor="middle" font-size="12" font-weight="600" fill="rgba(255,255,255,0.92)">${safeN.slice(0, 42)}</text>
    </svg>`;
  }

  function getTrendingShowcase() {
    const auc = getAuction();
    const aucCard = {
      id: auc.id,
      title: auc.title,
      desc: 'Verified 4-angle weekly community auction masterpiece — Pro & Master members can bid live every Sunday!',
      seller: auc.seller,
      area: auc.area,
      emoji: auc.emoji || '🏆',
      photoUrl: auc.photoUrl || './assets/showcase-pallet-garden.jpg',
      forSale: true,
      isAuction: true,
      priceInr: auc.currentBid,
      condition: 'Weekly Live Auction',
      verifiedBuild: true,
      sellerTrust: 96,
      angles: auc.angles,
      likes: auc.likes || 72,
      shares: auc.shares || 34,
      comments: []
    };
    const items = [aucCard, ...data.posts, ...SEED_POSTS].map((p) => {
      const frontAngle = p.angles && p.angles.front;
      const img = p.photoUrl || (frontAngle && (frontAngle.dataUrl || frontAngle.photoUrl)) || '';
      const likes = Number(p.likes || 0);
      const shares = Number(p.shares || 0);
      const sc = computeQualityScore(p);
      const heat = likes * 2 + shares * 3 + (p.isAuction ? 20 : 0) + (p.forSale ? 12 : 0) + (sc.total >= 85 ? 10 : 0);
      return {
        id: p.id,
        title: p.title,
        desc: p.desc || '',
        seller: p.seller || 'Eco Maker',
        area: p.area || 'India',
        emoji: p.emoji || '♻️',
        photoUrl: img,
        forSale: Boolean(p.forSale),
        isAuction: Boolean(p.isAuction),
        priceInr: Number(p.priceInr || 0),
        condition: p.condition || 'Handmade',
        likes,
        shares,
        grade: sc.grade,
        qualityScore: sc.total,
        heat,
        angleCount: sc.angleCount || 4
      };
    });
    // Sort by engagement (most liked & shared first)
    items.sort((a, b) => b.heat - a.heat);
    // Guarantee unique image paths in showcase deck so same photo never repeats
    const seenImg = new Set();
    return items.filter((it) => {
      if (!it.photoUrl) return false;
      if (seenImg.has(it.photoUrl)) return false;
      seenImg.add(it.photoUrl);
      return true;
    });
  }

  return {
    computeQualityScore,
    getPosts,
    getTrendingShowcase,
    addPost,
    toggleLike,
    hasLiked,
    recordShare,
    addComment,
    reserveItem,
    getOrders: () => data.orders,
    getAuction,
    placeBid,
    formatCountdown,
    makeAngleCardSvg
  };
})();
