// ScrapGenius — Social Community Feed, Live Street Clean-Up Proof, Daily Bonus Missions & Leaderboard
// Phase 1 stores user posts, cheers, comments & daily mission progress locally in localStorage.
// Ready to connect to a real-time backend (Firestore / Supabase / REST API) in Phase 2.

window.SG_SOCIAL = (function () {
  const POSTS_KEY = 'scrapgenius_social_posts_v1';
  const DAILY_KEY = 'scrapgenius_daily_tasks_v1';
  const COMMENTS_KEY = 'scrapgenius_social_comments_v1';
  const CHEERS_KEY = 'scrapgenius_social_cheers_v1';

  const SEED_POSTS = [
    {
      id: 'seed_1',
      type: 'cleanup',
      user: 'Karthik M.',
      avatar: '🧹',
      area: 'T. Nagar, Chennai',
      time: '12m ago',
      live: true,
      emoji: '🗑️',
      xpEarned: 80,
      title: {
        tanglish: 'Tea stall pakkathula kidandha 6 plastic cups dustbin-la pottitten!',
        tamil: 'டீ கடை அருகே இருந்த 6 பிளாஸ்டிக் கப்களை குப்பைத் தொட்டியில் போட்டேன்!',
        english: 'Picked up 6 stray plastic cups near the tea stall and binned them!'
      },
      caption: {
        tanglish: 'Morning walk-la chinna help — street clean-ah irukku, +80 Bonus XP!',
        tamil: 'காலை நடைப்பயிற்சியில் சின்ன உதவி — தெரு சுத்தமாச்சு!',
        english: 'Two minutes on my morning walk = spotless corner.'
      },
      tag: 'Dustbin Drop • Verified',
      cheers: { '👏': 24, '🔥': 18, '🌍': 31 },
      isDemo: true
    },
    {
      id: 'seed_2',
      type: 'reuse',
      user: 'Priya S.',
      avatar: '🌱',
      area: 'RS Puram, Coimbatore',
      time: '48m ago',
      live: false,
      emoji: '🧴',
      xpEarned: 60,
      title: {
        tanglish: '2 Sprite bottles → Self-watering pudina balcony planter!',
        tamil: '2 பிளாஸ்டிக் பாட்டில் → தானே நீர் பாய்ச்சும் புதினா தொட்டி!',
        english: 'Turned 2 Sprite bottles into self-watering mint planters!'
      },
      caption: {
        tanglish: 'Camera cut-line guide use pannen — first try-la exact fit!',
        tamil: 'கேமரா கட்-லைன் கைடு வச்சு பண்ணினேன் — செம ஃபிட்!',
        english: 'Used the 35% camera cut-line overlay — nailed it on the first try!'
      },
      tag: 'Craft • Lv.3',
      cheers: { '👏': 41, '🔥': 29, '🌍': 22 },
      isDemo: true
    },
    {
      id: 'seed_3',
      type: 'macro',
      user: 'Aravind R.',
      avatar: '🏗️',
      area: 'KK Nagar, Madurai',
      time: '2h ago',
      live: false,
      emoji: '🏙️',
      xpEarned: 120,
      title: {
        tanglish: 'Empty mottai maadi → Weekend Open-Air Cinema & Study Deck plan!',
        tamil: 'காலி மொட்டை மாடி → வீக்கெண்ட் சினிமா & படிப்பு தளம் திட்டம்!',
        english: 'Mapped our unused terrace into a solar open-air movie & study deck!'
      },
      caption: {
        tanglish: 'Scale ref “Building” set panni zone split blueprint ready pannitten.',
        tamil: 'பில்டிங் ஸ்கேல் ரெஃபரன்ஸ் வச்சு ஜோன் பிளான் ரெடி!',
        english: 'Calibrated with Building ref — cool-roof coat + string lights next weekend.'
      },
      tag: 'Building Vision',
      cheers: { '👏': 53, '🔥': 47, '🌍': 39 },
      isDemo: true
    },
    {
      id: 'seed_4',
      type: 'cleanup',
      user: 'Divya K.',
      avatar: '♻️',
      area: 'Indiranagar, Bengaluru',
      time: '3h ago',
      live: true,
      emoji: '🛍️',
      xpEarned: 80,
      title: {
        tanglish: 'Bus stop-la parandha snack wrappers collect panni dry-waste bin-la pottachu!',
        tamil: 'பஸ் ஸ்டாப் அருகே இருந்த பிளாஸ்டிக் கவர்களை குப்பைத் தொட்டியில் போட்டேன்!',
        english: 'Cleared stray snack wrappers from the bus stop into the dry-waste bin!'
      },
      caption: {
        tanglish: 'Daily task 1/3 complete! Next: scan an old shoebox.',
        tamil: 'டெய்லி டாஸ்க் 1/3 முடிஞ்சது!',
        english: 'Daily Clean-Up Bonus claimed — feels awesome!'
      },
      tag: 'Street Hero • Live',
      cheers: { '👏': 37, '🔥': 21, '🌍': 44 },
      isDemo: true
    }
  ];

  const DAILY_MISSIONS = [
    {
      id: 'cleanup',
      icon: '🗑️',
      target: 1,
      reward: 80,
      skill: 'cleanup',
      title: {
        tanglish: 'Street Litter → Dustbin Live Drop',
        tamil: 'தெரு குப்பை → குப்பைத் தொட்டி லைவ் போஸ்ட்',
        english: 'Toss Street Litter into Dustbin (Live)'
      },
      desc: {
        tanglish: 'Road/street waste dustbin-la pottu live post pannu!',
        tamil: 'சாலையில் உள்ள குப்பையை தொட்டியில் போட்டு லைவ் பகிருங்க!',
        english: 'Snap/post a live clean-up drop to the feed.'
      }
    },
    {
      id: 'scan',
      icon: '📐',
      target: 1,
      reward: 40,
      skill: 'craft',
      title: {
        tanglish: 'Camera / Reuse Blueprint Scan',
        tamil: 'கேமரா / ரீயூஸ் ஸ்கேன்',
        english: 'Scan Any Item or Building'
      },
      desc: {
        tanglish: 'Paper to building — edhaavadhu 1 item scan pannu.',
        tamil: 'பேப்பர் முதல் பில்டிங் வரை ஏதாவது 1 பொருளை ஸ்கேன் செய்யுங்க.',
        english: 'Analyze geometry of any scrap or space.'
      }
    },
    {
      id: 'cheer',
      icon: '👏',
      target: 2,
      reward: 35,
      skill: 'comedy',
      title: {
        tanglish: 'Cheer 2 Community Heroes',
        tamil: '2 சமூக போஸ்ட்களுக்கு வாழ்த்து',
        english: 'Cheer 2 Community Posts'
      },
      desc: {
        tanglish: 'Live feed-la 2 heroes-ku 👏 / 🔥 / 🌍 reaction kodu.',
        tamil: 'லைவ் ஃபீடில் 2 பேருக்கு வாழ்த்து ரியாக்ஷன் கொடுங்க.',
        english: 'Spread good vibes on the Live Feed.'
      }
    }
  ];

  const ALL_COMPLETE_BONUS = 100;

  const PEER_LEADERS = [
    { name: 'Ramesh K.', area: 'Coimbatore', score: 14200, cleanups: 24, avatar: '🏆', treeBadge: '🌺 Red Sandalwood' },
    { name: 'Divya P.', area: 'Chennai', score: 9400, cleanups: 18, avatar: '💎', treeBadge: '🌼 Golden Konnai' },
    { name: 'Aravind R.', area: 'Madurai', score: 5600, cleanups: 14, avatar: '🏗️', treeBadge: '🌳 Peepal Hero' },
    { name: 'Priya S.', area: 'Coimbatore', score: 2950, cleanups: 9, avatar: '🌱', treeBadge: '🌴 Coconut Palm' },
    { name: 'Karthik M.', area: 'Chennai', score: 1180, cleanups: 11, avatar: '🧹', treeBadge: '🌴 Coconut Palm' },
    { name: 'Surya V.', area: 'Trichy', score: 420, cleanups: 4, avatar: '⚡', treeBadge: '🌿 Neem Sapling' }
  ];

  const today = () => new Date().toISOString().slice(0, 10);

  let userPosts = [];
  let comments = {};
  let userCheers = {};
  let daily = { date: today(), progress: {}, claimed: {}, grandClaimed: false };

  try {
    userPosts = JSON.parse(localStorage.getItem(POSTS_KEY) || '[]');
    if (!Array.isArray(userPosts)) userPosts = [];
    comments = JSON.parse(localStorage.getItem(COMMENTS_KEY) || '{}') || {};
    userCheers = JSON.parse(localStorage.getItem(CHEERS_KEY) || '{}') || {};
    const savedDaily = JSON.parse(localStorage.getItem(DAILY_KEY) || 'null');
    if (savedDaily && savedDaily.date === today()) {
      daily = Object.assign(daily, savedDaily);
    }
  } catch (_) {}

  function persist() {
    try {
      localStorage.setItem(POSTS_KEY, JSON.stringify(userPosts.slice(0, 40)));
      localStorage.setItem(COMMENTS_KEY, JSON.stringify(comments));
      localStorage.setItem(CHEERS_KEY, JSON.stringify(userCheers));
      localStorage.setItem(DAILY_KEY, JSON.stringify(daily));
    } catch (_) {}
  }

  function getPosts(filter = 'all') {
    const all = [...userPosts, ...SEED_POSTS];
    if (filter === 'all') return all;
    return all.filter((p) => p.type === filter);
  }

  function addPost({ type = 'cleanup', user = 'You', area = 'My Street', title, caption, emoji = '🗑️', photo = null, beforePhoto = null, xpEarned = 80, live = true, tag = 'Live Drop' }) {
    const post = {
      id: 'u_' + Date.now().toString(36),
      type,
      user,
      avatar: type === 'cleanup' ? '🧹' : type === 'macro' ? '🏗️' : '✨',
      area: (area || 'My Street').trim(),
      time: 'Just now',
      live,
      emoji,
      photo: photo ? String(photo).slice(0, 260000) : null,
      beforePhoto: beforePhoto ? String(beforePhoto).slice(0, 220000) : null,
      xpEarned,
      title: typeof title === 'string' ? { tanglish: title, tamil: title, english: title } : title,
      caption: typeof caption === 'string' ? { tanglish: caption, tamil: caption, english: caption } : caption,
      tag,
      cheers: { '👏': 1, '🔥': 0, '🌍': 1 },
      isMine: true
    };
    userPosts.unshift(post);
    persist();
    return post;
  }

  function toggleCheer(postId, emoji) {
    const k = `${postId}_${emoji}`;
    const already = Boolean(userCheers[k]);
    userCheers[k] = !already;
    persist();
    return { added: !already, delta: already ? -1 : 1 };
  }

  function getCheerCount(post, emoji) {
    const base = (post.cheers && post.cheers[emoji]) || 0;
    const mine = userCheers[`${post.id}_${emoji}`] ? 1 : 0;
    return base + mine;
  }

  function hasCheered(postId, emoji) {
    return Boolean(userCheers[`${postId}_${emoji}`]);
  }

  function addComment(postId, text, author = 'You') {
    const clean = (text || '').trim();
    if (!clean) return [];
    if (!comments[postId]) comments[postId] = [];
    comments[postId].push({
      id: 'c_' + Date.now().toString(36),
      author,
      text: clean,
      time: 'now'
    });
    persist();
    return comments[postId];
  }

  function getComments(postId) {
    return comments[postId] || [];
  }

  function deletePost(postId) {
    userPosts = userPosts.filter((p) => p.id !== postId);
    persist();
  }

  function getDailyStatus() {
    return {
      date: daily.date,
      missions: DAILY_MISSIONS.map((m) => ({
        ...m,
        progress: daily.progress[m.id] || 0,
        done: Boolean(daily.claimed[m.id])
      })),
      allDone: DAILY_MISSIONS.every((m) => Boolean(daily.claimed[m.id])),
      grandClaimed: Boolean(daily.grandClaimed),
      grandBonus: ALL_COMPLETE_BONUS
    };
  }

  function recordDailyAction(actionId) {
    const mission = DAILY_MISSIONS.find((m) => m.id === actionId);
    if (!mission) return { rewarded: 0, grandReward: 0, mission: null };
    daily.progress[actionId] = Math.min(mission.target, (daily.progress[actionId] || 0) + 1);
    let rewarded = 0;
    let grandReward = 0;
    if (daily.progress[actionId] >= mission.target && !daily.claimed[actionId]) {
      daily.claimed[actionId] = true;
      rewarded = mission.reward;
    }
    if (!daily.grandClaimed && DAILY_MISSIONS.every((m) => Boolean(daily.claimed[m.id]))) {
      daily.grandClaimed = true;
      grandReward = ALL_COMPLETE_BONUS;
    }
    persist();
    return { rewarded, grandReward, mission };
  }

  function getUserCleanupCount() {
    return userPosts.filter((p) => p.type === 'cleanup').length;
  }

  function getLeaderboard(myScore, myName = 'You', myTreeBadge = '🌿 Neem Sapling') {
    const myCleanups = getUserCleanupCount();
    const rows = [
      ...PEER_LEADERS,
      { name: myName, area: 'Local Hero', score: myScore || 0, cleanups: myCleanups, avatar: '😎', treeBadge: myTreeBadge, isMe: true }
    ];
    const fn = window.SG_FUN;
    return rows
      .sort((a, b) => b.score - a.score)
      .map((r, i) => ({
        ...r,
        rank: i + 1,
        element: fn ? fn.getElementRank(r.score) : { icon: '🪨', name: 'Copper', color: '#A0522D', bg: '#F9ECE6' }
      }));
  }

  return {
    getPosts,
    addPost,
    deletePost,
    toggleCheer,
    getCheerCount,
    hasCheered,
    addComment,
    getComments,
    getDailyStatus,
    recordDailyAction,
    getUserCleanupCount,
    getLeaderboard,
    ALL_COMPLETE_BONUS
  };
})();
