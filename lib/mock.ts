import type { AnalysisResult } from './schema'

export const mockRequest =
  'Hi, build a modern website for my bakery. Make it simple and user-friendly. Need it ASAP. Include all necessary features. Logo is attached.'

export const mockResult: AnalysisResult = {
  requirements: [
    {
      id: 'req-1',
      text: 'A website for a bakery business',
      category: 'Scope',
      status: 'confirmed',
      quote: 'build a modern website for my bakery',
      reason: 'The client explicitly asks for a website and names the business type.',
      clarification: null,
    },
    {
      id: 'req-2',
      text: 'Client supplies their existing logo',
      category: 'Brand assets',
      status: 'confirmed',
      quote: 'Logo is attached',
      reason: 'The client states the logo is provided with the request.',
      clarification: 'Can you send the logo as a vector file (SVG, AI or EPS)?',
    },
    {
      id: 'req-3',
      text: 'Visual style should feel "modern"',
      category: 'Design',
      status: 'unclear',
      quote: 'modern website',
      reason: '"Modern" is subjective and gives no colour, type or layout direction.',
      clarification: 'Can you share 2–3 websites whose look and feel you like?',
    },
    {
      id: 'req-4',
      text: 'Simple, user-friendly experience',
      category: 'User experience',
      status: 'unclear',
      quote: 'Make it simple and user-friendly',
      reason: 'No target audience or primary visitor goal is defined, so "simple" cannot be measured.',
      clarification: 'Who are your main visitors, and what is the one thing they should do on the site?',
    },
    {
      id: 'req-5',
      text: 'Fast delivery timeline',
      category: 'Timeline',
      status: 'unclear',
      quote: 'Need it ASAP',
      reason: '"ASAP" is not a date. Scope and cost depend on the real deadline.',
      clarification: 'What is your target launch date, and is it tied to an event or opening?',
    },
    {
      id: 'req-6',
      text: 'Feature set for the site',
      category: 'Features',
      status: 'unclear',
      quote: 'Include all necessary features',
      reason: '"All necessary features" is open-ended and cannot be estimated without a list.',
      clarification:
        'Which of these do you need: menu, online ordering, contact form, gallery, opening hours, map?',
    },
    {
      id: 'req-7',
      text: 'Online cake ordering with delivery',
      category: 'Features',
      status: 'confirmed',
      quote: 'customers can order cakes online',
      reason: 'The model marked this as confirmed, but the quoted phrase does not appear in the request.',
      clarification: 'Do you want customers to order and pay online, or only browse the menu?',
      flagged: true,
    },
  ],
  missingDecisions: [
    {
      id: 'dec-1',
      decision: 'Budget range',
      question: 'What budget range are you working with for this project?',
      impact: { cost: 5, scope: 4, time: 2 },
      reason: 'Budget sets which features and how much custom design are feasible.',
    },
    {
      id: 'dec-2',
      decision: 'Online ordering & payments',
      question: 'Should customers be able to order and pay online, or only view the menu?',
      impact: { cost: 5, scope: 5, time: 4 },
      reason: 'E-commerce is the single largest swing in build effort and ongoing fees.',
    },
    {
      id: 'dec-3',
      decision: 'Pages & content ownership',
      question: 'Which pages do you need, and who will write the copy and supply photos?',
      impact: { cost: 3, scope: 4, time: 3 },
      reason: 'Missing content is the most common cause of launch delays.',
    },
    {
      id: 'dec-4',
      decision: 'Post-launch updates',
      question: 'Who will update the menu, prices and opening hours after launch?',
      impact: { cost: 3, scope: 2, time: 2 },
      reason: 'Decides whether the site needs an editable CMS.',
    },
    {
      id: 'dec-5',
      decision: 'Domain & hosting',
      question: 'Do you already own a domain and hosting, or should we set these up?',
      impact: { cost: 2, scope: 1, time: 1 },
      reason: 'Affects setup tasks and recurring costs, but not the design.',
    },
  ],
}
