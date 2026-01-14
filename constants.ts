
import { Ebook, Review } from './types';

export const TOTAL_STUDENT_EARNINGS = 600000;

export const PRIMARY_EBOOK: Ebook = {
  id: 'tiktok-blueprint-001',
  title: 'The TikTok Alpha Blueprint',
  subtitle: 'Master Content Creation & Global Monetization',
  description: 'Conceived by a team of elite creators who have generated over $1,000,000 in collective revenue. This blueprint is specifically designed for creators who want to scale from zero to $2,000/month in 30 days. We specialize in helping creators worldwide—including those in regions like Nigeria where monetization eligibility is traditionally restricted—to bypass barriers and tap into the global Creator Fund. Join 700+ successful students who have already transformed their digital presence into a wealth-generating asset.',
  price: 29,
  rating: 4.8,
  reviewCount: 742,
  coverImage: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop',
  features: [
    'Global Monetization (TikTok Creativity Program Setup)',
    'Growth Roadmap for Restricted Regions (Nigeria, etc.)',
    'Viral Algorithm Secrets & Hook Templates',
    'High-Conversion Affiliate & Brand Deal Scripts',
    '24/7 Creator Support Access'
  ]
};

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Sarah M.',
    rating: 5,
    comment: 'I didn’t know how TikTok worked at all. Within a week, I made my first $500. Now I’m at $2,000+ monthly.',
    earningsMention: '$2,000/mo',
    date: '2 days ago'
  },
  {
    id: 'r2',
    author: 'Jason L.',
    rating: 5,
    comment: 'Zeta’s strategy is unmatched. I earned $1,000 in just one week after buying this ebook. Highly recommend!',
    earningsMention: '$1,000/week',
    date: '1 week ago'
  },
  {
    id: 'r3',
    author: 'Chidi A.',
    rating: 5,
    comment: 'Finally, a way to monetize from Nigeria! The setup guide for the global fund is worth 100x the price.',
    earningsMention: 'Monetized!',
    date: '2 weeks ago'
  },
  {
    id: 'r4',
    author: 'Mike D.',
    rating: 5,
    comment: 'The dashboard and the structure of the book are so professional. Finally a real strategy that works.',
    earningsMention: '$3,000/mo',
    date: '3 weeks ago'
  },
  {
    id: 'r5',
    author: 'Anita K.',
    rating: 5,
    comment: 'I went from 200 followers to 15k in 14 days. This is the only guide you need for TikTok.',
    earningsMention: '15k Followers',
    date: '1 month ago'
  },
  {
    id: 'r6',
    author: 'David P.',
    rating: 4,
    comment: 'Great value for money. Already paid for itself 10x over.',
    earningsMention: '$470+',
    date: '1 month ago'
  },
  {
    id: 'r7',
    author: 'Sophie T.',
    rating: 5,
    comment: 'The creator background really shows. These guys know what they are talking about.',
    earningsMention: '$2,500',
    date: '2 months ago'
  },
  {
    id: 'r8',
    author: 'Chris W.',
    rating: 5,
    comment: 'The support is actually 24/7. Answered my questions about monetization overnight.',
    earningsMention: 'First Deal!',
    date: '2 months ago'
  },
  {
    id: 'r9',
    author: 'Linda G.',
    rating: 4,
    comment: 'A bit much information at once, but if you follow the steps, it works.',
    earningsMention: '$800/week',
    date: '2 months ago'
  },
  {
    id: 'r10',
    author: 'Tom B.',
    rating: 5,
    comment: 'Best investment I made this year. Period.',
    earningsMention: '$1,200',
    date: '3 months ago'
  }
];
