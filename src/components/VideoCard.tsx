import React from 'react';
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
    <h3 className="mt-4 text-lg leading-snug underline-offset-4 group-hover:underline">{item.title}</h3>
    <p className="mt-1 text-sm text-muted">
      {item.creator}, {item.location}
    </p>
  </button>
);
