export interface Package {
  id: number; name: string; price: string; originalPrice: string;
  description: string; features: string[]; highlighted: boolean; badge?: string;
}

export const packages: Package[] = [
  { id: 1, name: "Admission Starter", price: "₹2,999", originalPrice: "₹4,999",
    description: "Essential guidance to kickstart your engineering admission journey",
    features: ["Rank Analysis & Percentile Assessment", "Top 10 College Suggestions", "One 45-min Counselling Session", "Branch Guidance Report", "Email Support for 1 Week", "Basic CAP Round Overview"],
    highlighted: false },
  { id: 2, name: "College Selection Pro", price: "₹6,999", originalPrice: "₹9,999",
    description: "Comprehensive support for informed college and branch decisions",
    features: ["Detailed College Comparison Report", "Personalized Shortlist (20+ Colleges)", "Branch Suitability Analysis", "3 Consultation Sessions (60 min each)", "CAP Round Strategy Document", "Option Form Review", "Phone & WhatsApp Support", "Parent Consultation Session"],
    highlighted: true, badge: "Most Popular" },
  { id: 3, name: "Complete Admission Assistance", price: "₹14,999", originalPrice: "₹19,999",
    description: "End-to-end support from rank analysis to final admission",
    features: ["Everything in College Selection Pro", "End-to-End Counselling Support", "CAP Round Live Assistance", "ACAP Guidance & Strategy", "Option Form Filling Support", "Unlimited Consultation Sessions", "Dedicated Parent Sessions", "Document Verification Support", "Post-Admission Branch Change Guidance", "Priority WhatsApp Support", "1-Year Career Guidance Access"],
    highlighted: false }
];

export interface FAQ { id: number; question: string; answer: string; category: string; }

export const faqs: FAQ[] = [
  { id: 1, category: "branch", question: "Which branch should I choose for engineering?", answer: "Branch selection depends on your interests, aptitude, career goals, and market trends. Computer Science, IT, and AI & Data Science offer the highest placement rates currently. However, the best branch is one that aligns with your passion and strengths. We provide a detailed branch suitability analysis to help you decide." },
  { id: 2, category: "admission", question: "What percentile is needed for CSE in a good college?", answer: "For top government colleges like COEP or VJTI, you typically need 95+ percentile in MHT-CET for CSE. For good private colleges like PICT or VIT Pune, 85-92 percentile works well. The exact cutoffs vary each year based on seat availability and competition." },
  { id: 3, category: "branch", question: "Should I prioritize college or branch?", answer: "This is the most common dilemma! Generally, for top-tier colleges (COEP, VJTI), even non-CS branches offer good opportunities. For other colleges, branch matters more than college name. Our counselling helps you find the optimal balance based on your specific percentile and goals." },
  { id: 4, category: "admission", question: "What is ACAP and should I apply?", answer: "ACAP (Against CAP) is a direct admission process by colleges for seats remaining after CAP rounds. It's useful if you didn't get your preferred college in CAP or want to explore private college options. We guide you on when ACAP makes sense and when to avoid it." },
  { id: 5, category: "cap", question: "How many colleges should I keep in my CAP option form?", answer: "We recommend listing 40-60 options strategically. Start with ambitious choices, include realistic options in the middle, and keep safe choices at the end. The order matters significantly — our CAP strategy session covers the optimal ordering technique in detail." },
  { id: 6, category: "parent", question: "Is engineering still a good career choice in 2025?", answer: "Absolutely! Engineering, especially in CS, AI, Data Science, and emerging tech, offers excellent career prospects. The key is choosing the right branch and college. India's tech sector is booming with startup growth, digital transformation, and global opportunities." },
  { id: 7, category: "parent", question: "What is the typical ROI for engineering education?", answer: "Government college students typically recover their investment within 1-2 years of graduating. Private college students may take 2-4 years. CSE/IT graduates from good colleges often get packages of ₹6-15 LPA, making the ROI highly favorable." },
  { id: 8, category: "cap", question: "What happens if I don't get any college in CAP rounds?", answer: "Don't panic! You still have options: ACAP admissions, management quota seats, or considering other exam results (JEE Main for NITs/IIITs). We help you create a backup strategy so you're never left without options." },
  { id: 9, category: "parent", question: "Are education loans available for engineering?", answer: "Yes! Banks like SBI, Bank of Baroda, and Vidya Lakshmi portal offer education loans up to ₹10-20 lakhs for engineering. Interest rates range from 8-12%. Government college students often get loans at subsidized rates. We can guide you through the loan process." },
  { id: 10, category: "admission", question: "When do engineering admissions typically start?", answer: "MHT-CET results usually come in June-July. CAP Round 1 starts in August, followed by Round 2 and 3 in August-September. ACAP admissions run from September-October. JEE Main counselling (JoSAA) runs parallel. We provide a complete timeline checklist." }
];

export const newsItems = [
  "🎓 CAP Round 3 Schedule Released — Check Dates Now",
  "📊 MHT-CET 2025 Results Declared — Counselling Starts Soon",
  "🏫 New College Cutoffs Updated for Top Maharashtra Colleges",
  "📋 Engineering Admissions 2025-26 Open — Apply Now",
  "⚡ ACAP Admission Window Opens Next Week",
  "📈 Updated Placement Statistics for 2024-25 Batch Available"
];
