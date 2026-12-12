import { PROFILE } from '../data/portfolioData';

export interface ChatbotReply {
  text: string;
  includeContactLinks?: boolean;
}

interface KnowledgeRule {
  keywords: string[];
  answer: string;
  includeContactLinks?: boolean;
}

const KNOWLEDGE_RULES: KnowledgeRule[] = [
  {
    keywords: ['ayush'],
    answer:
      'Ayush Mishra is the Co-Founder of KLYVEN. We have been building KLYVEN together from day one—turning late-night architecture ideas into real products side by side.',
  },
  {
    keywords: ['vinayak'],
    answer:
      'Vinayak Pandey leads marketing at KLYVEN, shaping how people discover our work and helping our technology connect with real users.',
  },
  {
    keywords: ['kritarth'],
    answer:
      'Kritarth is our Advisor at KLYVEN, offering steady perspective, sharp feedback, and guidance whenever big product decisions matter.',
  },
  {
    keywords: ['anshik'],
    answer:
      'Anshik Mishra is our Speaker at KLYVEN—bringing our story to rooms and stages with energy and clarity.',
  },
  {
    keywords: ['team', 'founder', 'co-founder', 'cofounder', 'people', 'members', 'who is on', 'who builds'],
    answer:
      'KLYVEN is built together with an incredible core team: Ayush Mishra (Co-Founder), Vinayak Pandey (Marketing Leader), Kritarth (Advisor), and Anshik Mishra (Speaker).',
  },
  {
    keywords: ['where', 'from', 'location', 'city', 'india', 'pratapgarh', 'live', 'based'],
    answer:
      "I'm Naman Sharma, based in Pratapgarh, Uttar Pradesh, India—focused on building practical, human-centered technology.",
  },
  {
    keywords: ['pikoo', 'pikoo os', 'operating system', 'desktop'],
    answer:
      'Pikoo OS is our flagship project at KLYVEN—a personalized, AI-integrated desktop operating system designed to learn from your workflow, adapt its interface naturally, and serve as an intelligent everyday companion.',
  },
  {
    keywords: ['classsync', 'classync', 'school', 'classroom', 'study', 'whiteboard', 'student', 'teacher'],
    answer:
      'ClassSync is an AI-powered teaching and learning companion for schools that captures classroom sessions and turns them into structured study guides, visual diagrams, and organized homework tasks.',
  },
  {
    keywords: ['open tool', 'open tools', 'open source', 'mit', 'research', 'library', 'libraries', 'sdk'],
    answer:
      'Klyven Open Tools & Research is our suite of MIT-licensed developer utilities and experimental AI modules built to help independent developers ship faster.',
  },
  {
    keywords: ['klyven', 'company', 'startup', 'venture', 'site', 'website', 'qzz'],
    answer:
      'KLYVEN (@klyvenofficial, live at klyven.qzz.io) is the AI software company I co-founded in 2026 with Ayush Mishra. Under KLYVEN, we are building Pikoo OS, ClassSync, and open-source AI developer tools.',
  },
  {
    keywords: ['skill', 'skills', 'craft', 'tech', 'stack', 'good at', 'expertise', 'do you do'],
    answer:
      'My core focus is AI Systems & Research Tools alongside Product Strategy & Startup Leadership—taking ideas from zero to one and aligning product, design, and engineering around practical everyday usefulness.',
  },
  {
    keywords: ['achievement', 'achievements', 'milestone', 'milestones', 'accomplish', 'award', 'built'],
    answer:
      'Key milestones so far include founding KLYVEN in 2026, leading the architecture of Pikoo OS, shipping ClassSync and MIT-licensed Klyven Open Tools, launching klyven.qzz.io, and organizing our core builder team.',
  },
  {
    keywords: ['project', 'projects', 'working on', 'build'],
    answer:
      'Right now I am focused on ClassSync (our AI classroom companion) and Pikoo OS (our flagship AI-integrated desktop environment), alongside Klyven Open Tools & Research.',
  },
  {
    keywords: ['naman', 'who are you', 'about you', 'yourself', 'bio', 'infinity', 'mission', 'goal'],
    answer:
      'I am Naman Sharma (@naman.infinity)—an AI systems builder, product strategist, and founder of KLYVEN. My goal is making everyday life easier through calm, practical technology.',
  },
  {
    keywords: ['contact', 'reach', 'email', 'mail', 'insta', 'instagram', 'x', 'twitter', 'namanyou345', 'dm', 'message', 'hire', 'collab'],
    answer: `You can reach me directly on Instagram (${PROFILE.handle}), on X (${PROFILE.xHandle}), or by email at ${PROFILE.email}. I'd love to hear from you!`,
    includeContactLinks: true,
  },
  {
    keywords: ['hi', 'hello', 'hey', 'namaste', 'hii', 'yo', 'hola'],
    answer:
      'Hey there! Good to meet you. Feel free to ask me about my work, ClassSync, Pikoo OS, KLYVEN, or our team—or tap one of the quick questions above.',
  },
];

function matchesKeyword(normalized: string, keyword: string): boolean {
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`\\b${escaped}\\b`, 'i').test(normalized);
}

export function getNamanReply(rawQuestion: string): ChatbotReply {
  const normalized = rawQuestion.toLowerCase().trim();

  for (const rule of KNOWLEDGE_RULES) {
    if (rule.keywords.some((kw) => matchesKeyword(normalized, kw))) {
      return {
        text: rule.answer,
        includeContactLinks: rule.includeContactLinks,
      };
    }
  }

  return {
    text: `I don't have a built-in answer for that one yet—feel free to message me directly on Instagram (${PROFILE.handle}), X (${PROFILE.xHandle}), or email me at ${PROFILE.email} and I'll reply personally!`,
    includeContactLinks: true,
  };
}
