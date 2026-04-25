export type SignType = 
  | 'one' | 'peace' | 'water' | 'highfive' | 'rock' 
  | 'ice' | 'love' | 'fox' | 'spider' | 'super';

export interface SignLevel {
  id: number;
  sign: SignType;
  title: string;
  instruction: string;
  meaning: string;
  useCase: string;
  emoji: string;
}

export const signLevels: SignLevel[] = [
  { id: 1, sign: 'one', title: 'The Single Beam', instruction: 'Lift 1 finger.', meaning: 'Number One', useCase: 'Point to the sky to start!', emoji: '1️⃣' },
  { id: 2, sign: 'peace', title: 'The Peaceful Path', instruction: 'Lift 2 fingers.', meaning: 'Peace', useCase: 'Two fingers to bring harmony!', emoji: '✌️' },
  { id: 3, sign: 'water', title: 'The Ocean Flow', instruction: 'Lift 3 fingers.', meaning: 'Water', useCase: 'Three fingers to summon a river!', emoji: '💧' },
  { id: 4, sign: 'highfive', title: 'The Bright Sun', instruction: 'Open your whole hand.', meaning: 'High Five', useCase: 'Open your hand to shine light!', emoji: '🖐️' },
  { id: 5, sign: 'rock', title: 'The Solid Stone', instruction: 'Make a fist.', meaning: 'Rock', useCase: 'Make a fist to break the barriers!', emoji: '✊' },
  { id: 6, sign: 'ice', title: 'The Frost Spark', instruction: 'Lift only your pinky.', meaning: 'Ice / Pinky', useCase: 'Pinky up to freeze the magic!', emoji: '❄️' },
  { id: 7, sign: 'love', title: 'The Heart Core', instruction: 'Show love with thumb, index, and pinky.', meaning: 'Love', useCase: 'Share love to grow the flowers!', emoji: '🤟' },
  { id: 8, sign: 'fox', title: 'The Clever Fox', instruction: 'Hide your index finger and lift the others.', meaning: 'Fox', useCase: 'Call the forest animals!', emoji: '🦊' },
  { id: 9, sign: 'spider', title: 'The Web Weaver', instruction: 'Lift index, middle, and pinky.', meaning: 'Spider', useCase: 'Spin a web to bridge the gap!', emoji: '🕷️' },
  { id: 10, sign: 'super', title: 'The Lumina Burst', instruction: 'Show a thumbs up.', meaning: 'Super', useCase: 'Thumbs up to save the world!', emoji: '👍' },
];
