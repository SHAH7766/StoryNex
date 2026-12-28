import React from 'react';
import { Play } from 'lucide-react';
import type { VideoItem } from '../types';
import { Clip } from './Clip';
import { Tilt } from './Tilt';

interface VideoCardProps {
  item: VideoItem;
  onOpen: (item: VideoItem) => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({ item, onOpen }) => (
  <button type="button" onClick={() => onOpen(item)} className="group block w-full text-left">
    <Tilt glare>
      <div className="relative aspect-[9/14] overflow-hidden rounded-card">
        <Clip image={item.image} video={item.video} captions={item.captions} alt="" />
      </div>
    </Tilt>
    <div className="mt-4 flex items-center justify-between gap-3">
      <h3 className="text-lg leading-snug underline-offset-4 group-hover:underline">{item.title}</h3>
      {item.video && (
        <span aria-hidden="true" className="flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-2.5 py-1 text-xs font-semibold text-white">
          <Play size={11} fill="currentColor" /> {item.duration}
        </span>
      )}
    </div>
    <p className="mt-1 text-sm text-muted">
      {[item.creator, item.location].filter(Boolean).join(', ')}
    </p>
  </button>
);
