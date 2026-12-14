import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

type Holiday = {
  name: string;
  celebration: string;
  text: string;
};

const MAX_LENGTH = 140;
const MIN_LENGTH = 1;

const SUBJECTS = ['The', 'Today', 'Micro', 'Mini', 'Mini', 'Tiny'];
const NOUNS = ['Pause', 'Pause', 'Pause', 'Pause', 'Pause', 'Pause',
               'Sip', 'Sip', 'Sip', 'Sip', 'Sip', 'Sip',
               'Breathe', 'Breathe', 'Breathe', 'Breathe', 'Breathe', 'Breathe',
               'Moment', 'Moment', 'Moment', 'Moment', 'Moment', 'Moment',
               'Stop', 'Stop', 'Stop', 'Stop', 'Stop', 'Stop',
               'Dot', 'Dot', 'Dot', 'Dot', 'Dot', 'Dot',
               'Bit', 'Bit', 'Bit', 'Bit', 'Bit', 'Bit',
               'Note', 'Note', 'Note', 'Note', 'Note', 'Note',
               'Dot', 'Dot', 'Dot', 'Dot', 'Dot', 'Dot'];
const THEMES = ['of Doing Nothing', 'for Doing Nothing', 'for Nothing',
                'of Stopping', 'of Doing Nothing', 'of Stopping',
                'of Pausing', 'of Pausing', 'of Doing Nothing', 'of Doing Nothing',
                'of Breathing', 'of Stopping', 'of Doing Nothing',
                'for Stillness', 'for Stopping', 'for Pausing',
                'for a Pause', 'for Pausing', 'for Stillness',
                'of the Pause', 'of Nothing', 'of the Pause',
                'of a Moment', 'of a Moment', 'of a Moment',
                'of a Sip', 'of a Breathe', 'of a Breathe', 'of a Pause',
                'of a Stop', 'of a Dot', 'of a Bit', 'of a Moment'];

function generateName(): string {
  const subject = SUBJECTS[Math.floor(Math.random() * SUBJECTS.length)];
  const noun = NOUNS[Math.floor(Math.random() * NOUNS.length)];
  const theme = THEMES[Math.floor(Math.random() * THEMES.length)];
  if (noun === 'Pause' || noun === 'Stop' || noun === 'Dot') {
    if (Math.random() < 0.5) {
      return `${subject} ${noun}`;
    }
    return `${subject} ${noun}${theme}`;
  }
  if (noun === 'Pause' || noun === 'Sip' || noun === 'Breathe' || noun === 'Moment') {
    if (Math.random() < 0.6) {
      return `${noun}${theme}`;
    }
    return `${subject} ${noun}`;
  }
  return `${subject} ${noun}`;
}

function celebrateLine(): string {
  const lines = [
    'take one sip and put down your phone',
    'stand still for two full minutes',
    'close your eyes for one breath',
    'write one word in a small notebook',
    'light a candle and let it burn down',
    'make one small thing you have wanted',
    'look for something small and green',
    'say the word out loud three times',
    'turn off your screen for five minutes',
    'open a window and take one breath',
    'sit for one full minute',
    'write one kind word down',
    'set one small thing aside',
    'make one small thing you have wanted',
    'look for something small and green',
    'say the word out loud three times',
    'turn off your screen for five minutes',
    'open a window and take one breath',
    'sit for one full minute',
    'write one kind word down',
    'set one small thing aside',
    'make one small thing you have wanted',
    'look for something small and green',
    'say the word out loud three times',
    'turn off your screen for five minutes',
    'open a window and take one breath',
    'sit for one full minute',
    'write one kind word down',
    'set one small thing aside',
  ];
  return lines[Math.floor(Math.random() * lines.length)];
}

function generate(): Holiday {
  const name = generateName();
  const celebration = celebrateLine();
  const text = `${name}: ${celebration}.`;
  return { name, celebration, text };
}

const requested = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dir = existsSync(requested) ? requested : join(process.cwd(), 'output');
mkdirSync(dir, { recursive: true });

const holiday = generate();
const text = holiday.text;
writeFileSync(join(dir, 'entry.txt'), text, 'utf8');