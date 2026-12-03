import type { ImageMetadata } from 'astro';

import adoorTrailerThumb from '../assets/thumbnails/adoor-trailer.webp';
import gopinathTrailerThumb from '../assets/thumbnails/gopinath-trailer.webp';
import stallingVehicleThumb from '../assets/thumbnails/stalling-vehicle.webp';
import wtCastingCallThumb from '../assets/thumbnails/wt-casting-call.webp';
import wtTheaterAdThumb from '../assets/thumbnails/wt-theater-ad.webp';
import xmasProdReelsThumb from '../assets/thumbnails/xmas-prod-reels.webp';

export type ShowcaseAspect = '16:9' | '9:16';

export interface ShowcaseCut {
  id: string;
  driveFileId: string;
  title: string;
  client: string;
  category: string;
  hudCategory: string;
  aspect: ShowcaseAspect;
  aspectLabel: string;
  duration: string;
  thumbnail: ImageMetadata;
  streamUrl: string;
  driveStreamUrl: string;
  previewUrl: string;
}

export const SHOWCASE_CONTACT = {
  editorName: 'DHEERAJ C',
  availabilityLabel: 'AVAILABLE FOR COMMISSIONS',
  whatsappNumber: '919539794989',
  phoneDisplay: '+91 95397 94989',
  phoneHref: 'tel:+919539794989',
  whatsappHref: 'https://wa.me/919539794989',
  email: 'dheerajcheeppilatt@gmail.com',
  emailHref: 'mailto:dheerajcheeppilatt@gmail.com',
  location: 'Kozhikode, Kerala, India',
  driveFolderHref:
    'https://drive.google.com/drive/folders/1lXGKB4gSheozYimxkuvLpFqqI8KhYoXS',
} as const;

export const PROJECT_TYPE_OPTIONS = [
  'Commercial Video Spot',
  'Instagram / YouTube Reels',
  'Documentary / Trailer',
  'Full Delivery Pipeline',
] as const;

function makeDriveStreamUrl(driveFileId: string): string {
  return `https://drive.usercontent.google.com/download?id=${driveFileId}&export=download`;
}

function makeDrivePreviewUrl(driveFileId: string): string {
  return `https://drive.google.com/file/d/${driveFileId}/preview`;
}

export const TABLET_SHOWCASE_CUTS: ShowcaseCut[] = [
  {
    id: 'wt-cinema-spot',
    driveFileId: '1QP2pzxXOpzSbSUuQau2OtFx9ca6vloGr',
    title: 'Wise Talkies — Cinema Theater Spot',
    client: 'Wise Talkies',
    category: 'Commercial',
    hudCategory: 'Commercial Cut',
    aspect: '16:9',
    aspectLabel: '16:9',
    duration: '00:45',
    thumbnail: wtTheaterAdThumb,
    streamUrl: '/videos/wt-cinema-spot.mp4',
    driveStreamUrl: makeDriveStreamUrl('1QP2pzxXOpzSbSUuQau2OtFx9ca6vloGr'),
    previewUrl: makeDrivePreviewUrl('1QP2pzxXOpzSbSUuQau2OtFx9ca6vloGr'),
  },
  {
    id: 'wt-casting-call',
    driveFileId: '12jt5dyp38otUmAP2Voynj6DRXBaRAmip',
    title: 'Wise Talkies — Casting Call',
    client: 'Wise Talkies',
    category: 'Reel',
    hudCategory: 'Reel · 9:16 Letterbox',
    aspect: '9:16',
    aspectLabel: '9:16 / Letterbox',
    duration: '00:38',
    thumbnail: wtCastingCallThumb,
    streamUrl: '/videos/wt-casting-call.mp4',
    driveStreamUrl: makeDriveStreamUrl('12jt5dyp38otUmAP2Voynj6DRXBaRAmip'),
    previewUrl: makeDrivePreviewUrl('12jt5dyp38otUmAP2Voynj6DRXBaRAmip'),
  },
  {
    id: 'adoor-masterclass-trailer',
    driveFileId: '1--qsowMuLIFVx39LgHPiTXkjS_B_bcPj',
    title: 'Masterclass Trailer — Adoor Gopalakrishnan',
    client: 'Wise Talkies',
    category: 'Documentary Trailer',
    hudCategory: 'Documentary Trailer',
    aspect: '16:9',
    aspectLabel: '16:9',
    duration: '02:14',
    thumbnail: adoorTrailerThumb,
    streamUrl: '/videos/adoor-masterclass.mp4',
    driveStreamUrl: makeDriveStreamUrl('1--qsowMuLIFVx39LgHPiTXkjS_B_bcPj'),
    previewUrl: makeDrivePreviewUrl('1--qsowMuLIFVx39LgHPiTXkjS_B_bcPj'),
  },
  {
    id: 'christmas-festive-ad',
    driveFileId: '16wijCM8qxOtGSkBejQe_Na9GEb1deV5G',
    title: 'Christmas Campaign & Festive Ad',
    client: 'Retail Campaign',
    category: 'Commercial',
    hudCategory: 'Commercial Cut',
    aspect: '16:9',
    aspectLabel: '16:9',
    duration: '00:20',
    thumbnail: xmasProdReelsThumb,
    streamUrl: '/videos/christmas-festive-ad.mp4',
    driveStreamUrl: makeDriveStreamUrl('16wijCM8qxOtGSkBejQe_Na9GEb1deV5G'),
    previewUrl: makeDrivePreviewUrl('16wijCM8qxOtGSkBejQe_Na9GEb1deV5G'),
  },
  {
    id: 'gopinath-masterclass-trailer',
    driveFileId: '1VYmzIKjvEo4oCpS4XC_W3wVdGpv0LG3v',
    title: 'Masterclass Trailer — Gopinath Muthukad',
    client: 'Wise Talkies',
    category: 'Documentary Trailer',
    hudCategory: 'Documentary Trailer',
    aspect: '16:9',
    aspectLabel: '16:9',
    duration: '01:52',
    thumbnail: gopinathTrailerThumb,
    streamUrl: '/videos/gopinath-masterclass.mp4',
    driveStreamUrl: makeDriveStreamUrl('1VYmzIKjvEo4oCpS4XC_W3wVdGpv0LG3v'),
    previewUrl: makeDrivePreviewUrl('1VYmzIKjvEo4oCpS4XC_W3wVdGpv0LG3v'),
  },
  {
    id: 'stalling-vehicle-reel',
    driveFileId: '1IyTbHi9ojraw5m2LkNDj7M0o7OYWGa8j',
    title: 'Stalling Vehicle — Explainer Reel',
    client: 'Digital Campaign',
    category: 'Short-Form Reel',
    hudCategory: 'Short-Form Reel',
    aspect: '9:16',
    aspectLabel: '9:16 / Letterbox',
    duration: '00:54',
    thumbnail: stallingVehicleThumb,
    streamUrl: '/videos/stalling-vehicle-reel.mp4',
    driveStreamUrl: makeDriveStreamUrl('1IyTbHi9ojraw5m2LkNDj7M0o7OYWGa8j'),
    previewUrl: makeDrivePreviewUrl('1IyTbHi9ojraw5m2LkNDj7M0o7OYWGa8j'),
  },
];
