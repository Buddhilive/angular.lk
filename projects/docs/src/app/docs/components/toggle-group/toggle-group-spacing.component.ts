import { Component } from '@angular/core';
import { LucideBookmark, LucideHeart, LucideStar } from '@lucide/angular';
import { LkIcon, LkToggleGroup, LkToggleGroupItem } from 'lk';

@Component({
  selector: 'app-toggle-group-spacing',
  imports: [LkToggleGroup, LkToggleGroupItem, LkIcon],
  template: `
    <lk-toggle-group type="multiple" variant="outline" [spacing]="2" size="sm">
      <button
        lkToggleGroupItem
        value="star"
        aria-label="Toggle star"
        class="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-yellow-500 data-[state=on]:*:[svg]:stroke-yellow-500"
      >
        <lk-icon [icon]="starIcon" size="sm" />
        Star
      </button>
      <button
        lkToggleGroupItem
        value="heart"
        aria-label="Toggle heart"
        class="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-red-500 data-[state=on]:*:[svg]:stroke-red-500"
      >
        <lk-icon [icon]="heartIcon" size="sm" />
        Heart
      </button>
      <button
        lkToggleGroupItem
        value="bookmark"
        aria-label="Toggle bookmark"
        class="data-[state=on]:bg-transparent data-[state=on]:*:[svg]:fill-blue-500 data-[state=on]:*:[svg]:stroke-blue-500"
      >
        <lk-icon [icon]="bookmarkIcon" size="sm" />
        Bookmark
      </button>
    </lk-toggle-group>
  `,
})
export class ToggleGroupSpacingComponent {
  protected readonly starIcon = LucideStar;
  protected readonly heartIcon = LucideHeart;
  protected readonly bookmarkIcon = LucideBookmark;
}
