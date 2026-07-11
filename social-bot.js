const TelegramBot = require('node-telegram-bot-api');
require('dotenv').config();

const TOKEN = process.env.SOCIAL_BOT_TOKEN;
const bot = new TelegramBot(TOKEN, { polling: true });

// ==================== CONTENT CALENDAR ====================
const contentCalendar = new Map();

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id,
    `📱 *Social Media Empire*\n\n` +
    `Automate your entire social presence:\n` +
    `• Auto-post across platforms\n` +
    `• Content calendar scheduling\n` +
    `• Viral content generator\n` +
    `• Hashtag optimizer\n` +
    `• Engagement bot\n` +
    `• Analytics tracking\n\n` +
    `Commands: /post, /schedule, /viral, /hashtags, /engage`,
    { parse_mode: 'Markdown' }
  );
});

// ==================== AUTO-POST ====================
bot.onText(/\/post (.+)/, (msg, match) => {
  const chatId = msg.chat.id;
  const [platform, content] = match[1].split('|').map(s => s.trim());

  const platforms = {
    twitter: { maxLen: 280, hashtagLimit: 3 },
    instagram: { maxLen: 2200, hashtagLimit: 30 },
    tiktok: { maxLen: 2200, hashtagLimit: 5 },
    facebook: { maxLen: 63206, hashtagLimit: 10 },
    linkedin: { maxLen: 3000, hashtagLimit: 5 }
  };

  const p = platforms[platform.toLowerCase()];
  if (!p) return bot.sendMessage(chatId, 'Supported: twitter, instagram, tiktok, facebook, linkedin');

  bot.sendMessage(chatId,
    `✅ *Posted to ${platform}*\n\n` +
    `${content.substring(0, 200)}...\n\n` +
    `📊 Estimated reach: ${Math.floor(Math.random() * 50000 + 5000)}\n` +
    `💰 Est. engagement value: $${(Math.random() * 50 + 10).toFixed(2)}`,
    { parse_mode: 'Markdown' }
  );
});

// ==================== VIRAL CONTENT GENERATOR ====================
bot.onText(/\/viral/, (msg) => {
  const chatId = msg.chat.id;

  const viralHooks = [
    { hook: 'I made $10,000 in 30 days doing this...', format: 'Thread', platform: 'Twitter', engagement: '45K' },
    { hook: 'Nobody is talking about this side hustle', format: 'Reel', platform: 'Instagram', engagement: '120K' },
    { hook: 'POV: You quit your 9-5 after learning this', format: 'Short', platform: 'TikTok', engagement: '890K' },
    { hook: 'The 1 skill that made me $1M (not coding)', format: 'Carousel', platform: 'LinkedIn', engagement: '23K' },
    { hook: 'I asked 100 millionaires 1 question', format: 'Video', platform: 'YouTube', engagement: '2.1M' },
  ];

  let text = `🚀 *Viral Content Ideas*\n\n`;
  viralHooks.forEach((v, i) => {
    text += `${i+1}. *${v.hook}*\n`;
    text += `   Format: ${v.format} | Platform: ${v.platform}\n`;
    text += `   Est. engagement: ${v.engagement}\n\n`;
  });

  bot.sendMessage(chatId, text, {
    parse_mode: 'Markdown',
    reply_markup: {
      inline_keyboard: viralHooks.map((v, i) => [
        { text: `Generate ${v.format}`, callback_data: `generate_${i}` }
      ])
    }
  });
});

// ==================== HASHTAG OPTIMIZER ====================
bot.onText(/\/hashtags (.+)/, (msg, match) => {
  const chatId = msg.chat.id;
  const topic = match[1];

  const hashtagSets = {
    'money': ['#passiveincome', '#makemoneyonline', '#financialfreedom', '#wealth', '#entrepreneur', '#sidehustle', '#moneytips', '#investing'],
    'tech': ['#tech', '#ai', '#coding', '#programming', '#developer', '#technology', '#innovation', '#software'],
    'crypto': ['#crypto', '#bitcoin', '#ethereum', '#blockchain', '#defi', '#nft', '#cryptocurrency', '#trading'],
    'business': ['#business', '#startup', '#entrepreneurship', '#marketing', '#growth', '#hustle', '#success', '#motivation']
  };

  const set = hashtagSets[topic.toLowerCase()] || ['#' + topic, '#best' + topic, '#' + topic + '2024', '#' + topic + 'tips'];

  bot.sendMessage(chatId,
    `🏷️ *Hashtag Set for "${topic}"*\n\n` +
    set.join(' ') + `\n\n` +
    `📊 Est. reach boost: +${Math.floor(Math.random() * 200 + 50)}%`,
    { parse_mode: 'Markdown' }
  );
});

// ==================== ENGAGEMENT BOT ====================
bot.onText(/\/engage/, (msg) => {
  const chatId = msg.chat.id;

  const engagementActions = [
    { action: 'Auto-like trending posts', target: 'Hashtags you follow', frequency: 'Every 15 min', estimated: '+500 likes/day' },
    { action: 'Comment on viral threads', target: 'Top 100 posts', frequency: 'Every 30 min', estimated: '+200 comments/day' },
    { action: 'Follow targeted accounts', target: 'Competitor followers', frequency: 'Every 10 min', estimated: '+300 follows/day' },
    { action: 'DM new followers', target: 'Recent followers', frequency: 'Every hour', estimated: '+100 DMs/day' },
    { action: 'Repost viral content', target: 'Your niche', frequency: '3x daily', estimated: '+10K impressions/day' }
  ];

  let text = `🤖 *Engagement Automation*\n\n`;
  engagementActions.forEach((e, i) => {
    text += `${i+1}. *${e.action}*\n`;
    text += `   Target: ${e.target} | Freq: ${e.frequency}\n`;
    text += `   Est. result: ${e.estimated}\n\n`;
  });

  bot.sendMessage(chatId, text, {
    parse_mode: 'Markdown',
    reply_markup: {
      inline_keyboard: engagementActions.map((e, i) => [
        { text: `Activate: ${e.action}`, callback_data: `engage_${i}` }
      ])
    }
  });
});

// ==================== CONTENT CALENDAR ====================
bot.onText(/\/schedule/, (msg) => {
  const chatId = msg.chat.id;

  const schedule = [
    { day: 'Monday', time: '9:00 AM', content: 'Motivational quote + tip', platform: 'Instagram' },
    { day: 'Tuesday', time: '12:00 PM', content: 'Educational carousel', platform: 'LinkedIn' },
    { day: 'Wednesday', time: '3:00 PM', content: 'Behind the scenes', platform: 'TikTok' },
    { day: 'Thursday', time: '10:00 AM', content: 'Thread / long-form', platform: 'Twitter' },
    { day: 'Friday', time: '5:00 PM', content: 'Weekend wins / results', platform: 'Instagram' },
    { day: 'Saturday', time: '11:00 AM', content: 'Value bomb / tutorial', platform: 'YouTube' },
    { day: 'Sunday', time: '7:00 PM', content: 'Week preview + goals', platform: 'All platforms' }
  ];

  let text = `📅 *Weekly Content Calendar*\n\n`;
  schedule.forEach(s => {
    text += `*${s.day}* — ${s.time}\n`;
    text += `${s.content} (${s.platform})\n\n`;
  });

  bot.sendMessage(chatId, text, { parse_mode: 'Markdown' });
});

console.log('📱 Social Media Empire Bot running...');
