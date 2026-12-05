import { Component } from '@angular/core';
import {
  LkItem,
  LkItemContent,
  LkItemDescription,
  LkItemGroup,
  LkItemMedia,
  LkItemTitle,
} from 'lk';

const MUSIC = [
  {
    title: 'Midnight City Lights',
    artist: 'Neon Dreams',
    album: 'Electric Nights',
    duration: '3:45',
  },
  {
    title: 'Coffee Shop Conversations',
    artist: 'The Morning Brew',
    album: 'Urban Stories',
    duration: '4:05',
  },
  {
    title: 'Digital Rain',
    artist: 'Cyber Symphony',
    album: 'Binary Beats',
    duration: '3:30',
  },
];

@Component({
  selector: 'app-item-image',
  imports: [LkItem, LkItemContent, LkItemDescription, LkItemGroup, LkItemMedia, LkItemTitle],
  template: `
    <div class="flex w-full max-w-md flex-col gap-6">
      <lk-item-group class="gap-4">
        @for (song of music; track song.title) {
          <div role="listitem">
            <a lkItem variant="outline" href="#song">
              <lk-item-media variant="image">
                <img
                  [src]="'https://avatar.vercel.sh/' + song.title"
                  [alt]="song.title"
                  width="32"
                  height="32"
                  class="object-cover grayscale"
                />
              </lk-item-media>
              <lk-item-content>
                <lk-item-title class="line-clamp-1">
                  {{ song.title }} -
                  <span class="text-muted-foreground">{{ song.album }}</span>
                </lk-item-title>
                <lk-item-description>{{ song.artist }}</lk-item-description>
              </lk-item-content>
              <lk-item-content class="flex-none text-center">
                <lk-item-description>{{ song.duration }}</lk-item-description>
              </lk-item-content>
            </a>
          </div>
        }
      </lk-item-group>
    </div>
  `,
})
export class ItemImageComponent {
  protected readonly music = MUSIC;
}
