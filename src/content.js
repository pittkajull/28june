/**
 * Every word on this site lives here.
 * Edit this file to change copy — no component logic needs to be touched.
 */

export const person = {
  name: 'Amalia Azzahro',
  firstName: 'Amalia',
  age: 19,
  birthday: 'June 28',
  signature: 'With everything I meant to say',
  signedBy: 'You can call me anything you want',
}

export const hero = {
  eyebrow: `${person.birthday} · A letter that became a place`,
  name: person.name,
  subtitle: '19 Years of Wonder',
  intro:
    'Some things are too big for a text message. So I built you somewhere to put them.',
  scrollPrompt: 'Scroll gently',
}

export const envelope = {
  eyebrow: '',
  title: 'There is a letter for you',
  hint: 'Tap the envelope',
  addressedTo: 'Amalia',
  addressLine: 'somewhere she is loved',
  sealInitial: 'A',
  openLabel: 'Open the letter addressed to Amalia',
  letterGreeting: 'Dear Amalia,',
  letterBody: [
    "If you're reading this, it means you actually opened it — thank you for that. I wanted to build you something different this year. Not just a message that gets scrolled past, but a little space made entirely out of memories and things I've always wanted to say properly.",
    "Happy 19th birthday. Nothing here is in a hurry, so you shouldn't be either. Take your time. There's a lot I want you to see, and all of it is yours to keep.",
  ],
  letterSignoff: 'Take your time,',
  continueHint: 'Keep scrolling when you’re ready',
}

export const gallery = {
  eyebrow: '',
  title: 'Small things I never forgot',
  subtitle:
    'A few photographs, scattered the way they would be if I had actually printed them. Tap any of them.',
  flipHint: 'Tap to read the back',
}

export const cake = {
  eyebrow: '',
  title: 'Make a wish',
  subtitle:
    'Nineteen candles, all lit and waiting. Whenever you’re ready — blow them out.',
  buttonLabel: 'Blow out the candles',
  blowingLabel: 'Hold that wish…',
  doneLabel: 'Light them again',
  wishPrompt: 'Close your eyes first. I’ll wait.',
  revealTitle: 'Happy Birthday, Amalia.',
  revealBody: [
    "Nineteen looks good on you already. I hope this year brings you closer to everything you're chasing — the big, loud dreams and the quiet ordinary joys too. A morning that starts slow. A day where nothing goes wrong. People who are gentle with you for no particular reason.",
    'You deserve a year that is kind to you. One that finally rewards how hard you try and how much you care, because you do both more than anyone notices.',
    "Whatever happens next, wherever this year takes you, I hope you always know exactly how much you're worth.",
  ],
}

export const wishes = {
  eyebrow: '',
  title: 'Things I wish for you',
  subtitle:
    'Seven of them, folded up. Open them in any order — or all at once, if you’re impatient.',
  openAllLabel: 'Open all',
  closeAllLabel: 'Fold them back up',
  cards: [
    {
      id: 'dreams',
      label: 'For your dreams',
      glyph: '✦',
      body: 'May you chase them without flinching, and may you never shrink yourself to fit somewhere too small for you. You were not built to be the quiet version of yourself.',
    },
    {
      id: 'health',
      label: 'For your health',
      glyph: '❀',
      body: 'May your body and your mind always find their way back to rest, even on the days that ask too much of you. Please eat properly. Please sleep. I mean it.',
    },
    {
      id: 'family',
      label: 'For your family',
      glyph: '⌂',
      body: 'May you always have a home to return to, and people in it who remind you who you are when you forget. May you get many more years of ordinary evenings with them.',
    },
    {
      id: 'journey',
      label: 'For your journey ahead',
      glyph: '➶',
      body: 'May every new chapter teach you something worth keeping. May the detours turn out to be the point, and may you never stop growing into whoever you are meant to become.',
    },
    {
      id: 'heart',
      label: 'For your heart',
      glyph: '♡',
      body: 'May it heal all the way through, love wisely when it chooses to, and never be handed to anyone who does not understand what they are holding.',
    },
    {
      id: 'people',
      label: 'For the people around you',
      glyph: '✧',
      body: 'May you be surrounded by people who only add to your life and never quietly take from it. May you learn early which is which — earlier than I did.',
    },
    {
      id: 'yourself',
      label: 'For how you see yourself',
      glyph: '☾',
      body: 'May you one day look at yourself with the same warmth other people have always looked at you with. You have been kind to everyone else first for long enough.',
    },
  ],
}

export const vinyl = {
  eyebrow: 'Bonus Track',
  title: 'A song for you',
  subtitle:
    'Tap the record to put it on. I picked this one because it felt like you.',
}

export const apology = {
  eyebrow: '',
  title: 'One more thing, quietly',
  lockHint: 'Tap the lock',
  unlockLabel: 'Unlock the private note',
  unlockedHint: 'Unlocked',
  body: [
    "This part isn't easy to write, but it matters more to me than the rest of the page.",
    "I know I made mistakes. There were moments I wasn't the person you needed, and moments I hurt you when I should have done better and known better. I'm not writing this to ask for anything back, and not to explain it away. Only to say it plainly: I'm sorry. For the times I fell short, for the pain I caused, I own all of it.",
    "You didn't deserve that. I hope that wherever you are now, you are surrounded by people who only ever add to your life.",
  ],
}

export const closing = {
  eyebrow: '',
  title: 'Thank you for opening every part of this',
  body: [
    'You made it all the way to the end, which is more than I hoped for. Whatever we are now, I will always be glad I got to know you.',
    "Happy birthday, Amalia. Here's to nineteen, and to everything good that is still ahead of you — most of it hasn't even happened yet.",
  ],
  candleHint: 'Tap the candle to leave it burning',
  candleLitHint: 'It stays lit as long as you’re here.',
  wishBoxTitle: 'Leave a wish for yourself',
  wishBoxHint:
    'This one is only for you. It never leaves this page, and it is not sent anywhere.',
  wishBoxPlaceholder: 'This year, I hope I…',
  wishBoxButton: 'Keep it',
  wishBoxSaved: 'Kept. Only you can see it.',
  wishBoxReset: 'Write a different one',
  signature: person.signature,
  signatureName: person.signedBy,
  footer: `For Amalia Azzahro · ${person.birthday}`,
}

export const audio = {
  onLabel: 'Turn the music on',
  offLabel: 'Turn the music off',
  note: 'Music is off until you say so.',
}
