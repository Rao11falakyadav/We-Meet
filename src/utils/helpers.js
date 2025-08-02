import { differenceInDays, format, isToday, parseISO } from 'date-fns';

// Calculate days together
export const calculateDaysTogether = (startDate) => {
  if (!startDate) return 0;
  const start = typeof startDate === 'string' ? parseISO(startDate) : startDate;
  return differenceInDays(new Date(), start);
};

// Format date to readable string
export const formatDate = (date, formatString = 'MMMM dd, yyyy') => {
  if (!date) return '';
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatString);
};

// Generate random love note
export const generateLoveNote = () => {
  const loveNotes = [
    "Every moment with you feels like a beautiful dream I never want to wake up from.",
    "Your smile is my favorite sight in the world.",
    "I fall in love with you a little more every day.",
    "You make ordinary moments extraordinary just by being there.",
    "My heart still skips a beat when I see you.",
    "You're the first person I want to share good news with and the one I need when times are tough.",
    "I love the way your eyes light up when you talk about things you're passionate about.",
    "Being with you feels like coming home.",
    "You understand me in ways no one else ever has.",
    "I'm so grateful that out of all the people in the world, I found you.",
  ];
  
  const randomIndex = Math.floor(Math.random() * loveNotes.length);
  return loveNotes[randomIndex];
};

// Generate random love reminder
export const generateLoveReminder = () => {
  const loveReminders = [
    'Send a sweet text to your partner today!',
    'Plan a surprise date night this weekend.',
    'Share a memory that made you smile.',
    'Express gratitude for something your partner did recently.',
    'Take a moment to appreciate your journey together.',
    'Give your partner a compliment today.',
    'Ask about their day and really listen to their answer.',
    'Do a small act of service for your partner.',
    'Suggest trying something new together.',
    'Leave a love note somewhere they will find it.',
  ];
  
  const randomIndex = Math.floor(Math.random() * loveReminders.length);
  return loveReminders[randomIndex];
};

// Generate horoscope
export const generateHoroscope = () => {
  const horoscopes = [
    "The stars align for romance today. Make time for your partner and express your feelings openly.",
    "Communication is highlighted today. Share your thoughts and listen to your partner's perspective.",
    "A perfect day for planning future adventures together. Dream big with your loved one.",
    "Your relationship energy is strong today. Use it to overcome any challenges as a team.",
    "Today brings opportunities for deeper connection. Be vulnerable and authentic with your partner.",
    "The universe supports acts of love today. A small gesture will have a big impact.",
    "Patience in love brings rewards today. Take time to understand your partner's needs.",
    "Creative energy flows between you and your partner today. Express your love in artistic ways.",
    "Your relationship enters a phase of growth. Nurture it with attention and care.",
    "The cosmos highlights your compatibility today. Celebrate what makes your relationship special.",
  ];
  
  const randomIndex = Math.floor(Math.random() * horoscopes.length);
  return horoscopes[randomIndex];
};

// Generate gift ideas based on budget
export const generateGiftIdeas = (budget) => {
  const lowBudgetGifts = [
    "Handwritten love letter",
    "Homemade dinner with candles",
    "Playlist of songs that remind you of them",
    "Photo collage of your memories",
    "Their favorite treat or snack",
    "Movie night at home with their favorite films",
    "A book by their favorite author",
    "Hand-picked wildflower bouquet",
    "Homemade coupon book for future dates",
    "Stargazing picnic",
  ];
  
  const mediumBudgetGifts = [
    "Tickets to a local event or show",
    "Spa day at home kit",
    "Subscription box related to their interests",
    "Personalized jewelry item",
    "Weekend getaway to a nearby town",
    "Cooking class together",
    "Custom photo album",
    "Nice bottle of wine or spirits",
    "Plant or flower subscription",
    "Cozy throw blanket for movie nights",
  ];
  
  const highBudgetGifts = [
    "Weekend trip to a destination they love",
    "High-quality tech gadget they've been wanting",
    "Luxury watch or jewelry piece",
    "Concert tickets for their favorite artist",
    "Professional photoshoot together",
    "Fine dining experience",
    "Spa retreat weekend",
    "Designer item they've had their eye on",
    "Hot air balloon ride",
    "Custom artwork commission",
  ];
  
  if (budget === 'low') {
    const randomIndex = Math.floor(Math.random() * lowBudgetGifts.length);
    return lowBudgetGifts[randomIndex];
  } else if (budget === 'medium') {
    const randomIndex = Math.floor(Math.random() * mediumBudgetGifts.length);
    return mediumBudgetGifts[randomIndex];
  } else {
    const randomIndex = Math.floor(Math.random() * highBudgetGifts.length);
    return highBudgetGifts[randomIndex];
  }
};

// Generate love story
export const generateLoveStory = (userName, partnerName) => {
  const storyTemplates = [
    `In a world full of chance encounters, ${userName} and ${partnerName} found each other at a local coffee shop. Their eyes met over steaming cups, and conversation flowed as easily as the coffee. What started as a simple morning ritual turned into weekend adventures, late-night talks, and a love that grew stronger with each passing day. Five years from now, they'll be living in their dream home, having built a life filled with laughter, mutual support, and the kind of love that inspires everyone around them.`,
    
    `${userName} never believed in fate until meeting ${partnerName} at a friend's wedding. They danced under twinkling lights, and something clicked—a recognition of finding home in another person. Their relationship blossomed through thoughtful texts, surprise visits, and being each other's biggest supporters. In their future, they'll travel the world together, collecting memories like treasures, while building a foundation of trust and understanding that withstands any challenge.`,
    
    `The day ${userName} and ${partnerName} met while volunteering at a community garden, they planted more than just seeds. Their love grew organically, nurtured by shared values and complementary differences. They challenged each other to grow, supported each other's dreams, and created a partnership based on equality and respect. Their future holds a beautiful balance of adventure and stability, with a home filled with plants, pets, and the family they'll create together.`,
  ];
  
  const randomIndex = Math.floor(Math.random() * storyTemplates.length);
  return storyTemplates[randomIndex];
};