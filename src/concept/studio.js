import avatar from './media/studio-avatar-fullscreen.webp';
import anchorless from './media/studio-anchorless.webp';

// The December Accelerator demo uses the same Phoenix forecast for both outputs.
export const studioFormats = [
  {
    id: 'avatar',
    name: 'Avatar Fullscreen',
    photo: avatar,
    alt: 'Digital anchor Edie Murro presents a Phoenix storm forecast beside a weather graphic.',
    story:
      'Edie Murro, the digital anchor, delivers the forecast. Viewers can see the temperature, wind and chance of rain alongside her.',
  },
  {
    id: 'anchorless',
    name: 'Anchorless',
    photo: anchorless,
    alt: 'The same Phoenix storm forecast fills the screen with a temperature of 63 degrees and a 73% chance of rain.',
    story:
      'The same narration plays over a full-screen forecast. The producer can give the numbers more room without recording another take.',
  },
];
