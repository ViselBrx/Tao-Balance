import { SidebarCopy } from './types';
import { productivityEn } from './productivity';
import { workspaceEn } from './workspace';

export const en: SidebarCopy = {
  workspace: workspaceEn,
  productivity: productivityEn,
  titles: {
    discovery: 'Discover Your Tao',
    identity: 'Tao Identity',
    affinity: 'Affinity',
    dominance: 'Dominance',
    antithesis: 'Antithesis',
    resonance: 'Resonance',
  },
  languageLabel: 'Language',
  autoLanguage: 'Automatic (VS Code)',
  languagePicker: 'Choose the language of your Tao',
  languageError:
    'VS Code could not save the language. Your current words remain; try choosing again.',
  timer: {
    title: 'Time within the circle',
    minutes: 'Duration (minutes)',
    start: 'Start',
    pause: 'Pause',
    resume: 'Resume',
    reset: 'Reset',
    save: 'Save as default for {element}',
    saved: '{element} will keep this duration for your next passage.',
    invalidDuration: 'Choose a whole duration from 1 to 240 minutes.',
    saveError:
      'VS Code could not save this Tao’s duration. You can still use it for this countdown.',
    durationHint: 'Each nature keeps an editable duration. Choose yours before beginning.',
    status: {
      idle: 'Ready to start',
      running: 'Running',
      paused: 'Paused',
      completed: 'Completed',
    },
    messages: {
      wood: {
        idle: 'Prepare the ground. How much time will you give this new branch?',
        running: 'Roots find a passage, one moment at a time.',
        paused: 'The roots can wait. Return when there is room to grow.',
        completed: 'This branch has reached its end. Let the clearing breathe before the next.',
      },
      fire: {
        idle: 'Give the ember a boundary. How long will you tend this flame?',
        running: 'Keep the flame close to its purpose; it need not consume the whole forest.',
        paused: 'The ember rests beneath the ash. Its warmth can wait.',
        completed: 'The flame has completed its passage. Step back and let its warmth settle.',
      },
      earth: {
        idle: 'Set a stone in the circle. How much time will you give this foundation?',
        running: 'The ground bears each moment without haste.',
        paused: 'The ground remains beneath you. Rest before laying the next stone.',
        completed: 'This layer is settled. Leave space to rest before building higher.',
      },
      metal: {
        idle: 'Measure the gesture before the blade moves. Choose its duration.',
        running: 'A measured edge follows one line at a time.',
        paused: 'The blade is still. The pause belongs to the gesture too.',
        completed: 'The gesture is complete. Set down the edge and release your grip.',
      },
      water: {
        idle: 'Read the shore before entering the current. Choose the length of this passage.',
        running: 'The current follows its course without forcing the shore.',
        paused: 'The water gathers in stillness. There is no need to force its return.',
        completed:
          'The current has reached the shore. Let the waters settle before another crossing.',
      },
    },
  },
  language: 'en',
  eyebrow: 'Five elements. Five paths. One choice.',
  intro:
    'On the shores of Shinsenkyo, flowers conceal what the eye cannot grasp. To sense Tao is to look beneath that beauty: strength and fragility share the same roots.',
  invitation:
    'Wood, Fire, Earth, Metal, Water. Learn how each flows before naming your affinity. No trial will choose in your place.',
  begin: 'Enter the fivefold circle',
  steps: ['I · Knowledge', 'II · Reflection', 'III · Choice'],
  reflection: 'Read the five natures. Stay with each long enough to notice what draws you to it.',
  choice: 'Choose your affinity.',
  choiceHint:
    'Set aside the power you wish to wield. Which nature do you already recognize in yourself?',
  noSelection: 'The circle is still open. Explore an element before establishing your affinity.',
  continue: 'Carry this nature forward',
  back: 'Return to the shore',
  explore: 'Revisit the five natures',
  establish: 'Establish Affinity',
  cancel: 'Keep exploring',
  confirmTitle: 'Give your Tao a name?',
  identityIntro:
    'One nature within the fivefold circle. Follow its strength, and learn where it yields.',
  relations: {
    dominance:
      '{affinity} restrains {other}. This is one turn of the cycle; it grants no mastery over the whole.',
    antithesis:
      '{other} restrains {affinity}. Even on Shinsenkyo, knowing where strength gives way is part of perceiving Tao.',
    resonance:
      '{other} nourishes {affinity}. A Tao does not stand alone: what another nature gives, yours can receive.',
  },
  cycleHeading: 'The fivefold circle',
  cycleIntro:
    'Follow the outer arrows to see what nourishes each nature. Follow the inner arrows to see what restrains it.',
  generation: 'Outer · generation',
  dominance: 'Inner · dominance',
  diagramAlt:
    'Five Tao attributes. Outer arrows show generation; dashed inner arrows show dominance. All relationships are also written below.',
  cycleAction: 'Read the elemental cycle',
  closing: {
    discovery: 'Shinsenkyo’s beauty does not reveal every path. Before crossing the island, learn the nature of your Tao.',
    wood: 'On Shinsenkyo, not every flower reveals what it holds. Grow without losing sight of your own roots.',
    fire: 'Among Shinsenkyo’s flowers, keep an ember for the journey home. The will to return also nourishes Tao.',
    earth: 'Even beneath the Tensen’s gardens, the ground bears every step. Find there the steadiness to continue.',
    metal: 'Like a blade in an Asaemon’s hands, strength calls for a deliberate gesture. Sense the moment before the cut.',
    water: 'The waters around Shinsenkyo offer no straight passage. Read the current before choosing the next shore.',
  },
  note: 'An independent tribute to Hell’s Paradise: Jigokuraku. These reflections are written for Tao Balance; they are not character dialogue or an official personality system.',
  companion:
    'Created to accompany Hells Paraside Theme. The panel follows the colors of your current VS Code theme.',
  resetTitle: 'Release your place in the circle?',
  reset: 'Reset Affinity',
  resetDone: 'Your affinity has been released. The five natures await you again at the shore.',
  noAffinity:
    'No affinity bears your name yet. Open Discover Your Tao to explore the five natures.',
  saveError:
    'This affinity could not take root: VS Code could not save it. Your previous Tao remains. Try establishing it again.',
  resetError:
    'VS Code could not release the saved affinity. Your current Tao remains. Try Reset Tao again.',
  elements: {
    wood: {
      name: 'Wood',
      principle: 'Growth',
      traits: ['Creativity', 'Adaptability', 'Renewal'],
      description:
        'Shinsenkyo blooms beyond every boundary. Wood carries that restless movement: roots seeking a passage, branches bending without abandoning their direction. Its strength is the willingness to take a new shape.',
      reflection: 'When the path closes, do you look for a place where a root could pass?',
      confirmation:
        'You have chosen Wood. Let roots, growth and renewal mark your place in the circle?',
      established:
        'Wood has taken root. {resonance} nourishes your Tao; {antithesis} is its Antithesis. Growth has found its place in the circle.',
      release:
        'You are about to release Wood. The roots you recognized need not bind your next choice. Return to the five natures?',
    },
    fire: {
      name: 'Fire',
      principle: 'Intensity',
      traits: ['Courage', 'Conviction', 'Initiative'],
      description:
        'Against the island’s deceptive stillness, an ember insists on moving. Fire is intention given heat: the courage to act while doubt is still present. Its nature asks where the flame is directed, as much as how brightly it burns.',
      reflection: 'When hesitation gathers, what is the ember that makes you take the first step?',
      confirmation:
        'You have chosen Fire. Let the ember of intention mark your place in the circle?',
      established:
        'Fire has found its ember. {resonance} nourishes your Tao; {antithesis} is its Antithesis. Let the flame carry a purpose.',
      release:
        'You are about to release Fire. An ember can be set down without denying the warmth it gave. Return to the five natures?',
    },
    earth: {
      name: 'Earth',
      principle: 'Stability',
      traits: ['Patience', 'Perseverance', 'Constancy'],
      description:
        'Beneath Shinsenkyo’s impossible flowers lies the ground that bears them. Earth is the quiet work of sustaining: remaining present through change, making room for weight, allowing a foundation to form before reaching higher.',
      reflection: 'While everything around you changes, what do you choose to keep steady?',
      confirmation:
        'You have chosen Earth. Let patience and a steady foundation mark your place in the circle?',
      established:
        'Earth has settled into the circle. {resonance} nourishes your Tao; {antithesis} is its Antithesis. There is strength beneath the bloom.',
      release:
        'You are about to release Earth. A foundation can hold a chapter without holding every chapter that follows. Return to the five natures?',
    },
    metal: {
      name: 'Metal',
      principle: 'Discipline',
      traits: ['Precision', 'Restraint', 'Clarity'],
      description:
        'An Asaemon’s blade suggests more than an edge: a measured gesture, a pause, a line held with care. Metal is refinement. It gives form to intention by recognizing what to keep and what to let fall away.',
      reflection: 'Before the gesture, can you recognize the moment that calls for restraint?',
      confirmation:
        'You have chosen Metal. Let precision and a measured edge mark your place in the circle?',
      established:
        'Metal has found its form. {resonance} nourishes your Tao; {antithesis} is its Antithesis. An edge gains meaning through restraint.',
      release:
        'You are about to release Metal. Setting down an edge can be as deliberate as shaping it. Return to the five natures?',
    },
    water: {
      name: 'Water',
      principle: 'Wisdom',
      traits: ['Observation', 'Intuition', 'Serenity'],
      description:
        'The waters around Shinsenkyo offer no straight road. Water listens to the shape of the shore, gathers in the depths and moves when a passage opens. To yield in one place may be how it continues in another.',
      reflection:
        'Before pressing against an obstacle, do you notice the current passing around it?',
      confirmation:
        'You have chosen Water. Let depth, perception and a flowing path mark your place in the circle?',
      established:
        'Water has found its course. {resonance} nourishes your Tao; {antithesis} is its Antithesis. The current can yield and still continue.',
      release:
        'You are about to release Water. A current may change its course without losing the sea. Return to the five natures?',
    },
  },
};

export default en;
