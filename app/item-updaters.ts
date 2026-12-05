import type { Item } from './gilded-rose';

const BACKSTAGE_DOUBLE_GAIN_THRESHOLD = 11;
const BACKSTAGE_TRIPLE_GAIN_THRESHOLD = 6;

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;

export interface ItemUpdater {
  update(item: Item): void;
}

abstract class DegradingItemUpdater implements ItemUpdater {
  protected abstract readonly dailyQualityLoss: number;

  update(item: Item): void {
    this.decreaseQuality(item, this.dailyQualityLoss);
    item.sellIn -= 1;
    if (item.sellIn < 0) {
      this.decreaseQuality(item, this.dailyQualityLoss);
    }
  }

  private decreaseQuality(item: Item, points: number) {
    if (item.quality > MIN_QUALITY) {
      item.quality -= points === 1 ? points : Math.min(item.quality, points);
    }
  }
}

export class NormalItemUpdater extends DegradingItemUpdater {
  protected readonly dailyQualityLoss = 1;
}

export class ConjuredItemUpdater extends DegradingItemUpdater {
  protected readonly dailyQualityLoss = 2;
}

export class AgedBrieUpdater implements ItemUpdater {
  update(item: Item): void {
    if (item.quality < MAX_QUALITY) {
      item.quality += 1;
    }

    item.sellIn -= 1;
    if (item.sellIn < 0 && item.quality < MAX_QUALITY) {
      item.quality += 1;
    }
  }
}

export class BackstagePassUpdater implements ItemUpdater {
  update(item: Item): void {
    if (item.quality < MAX_QUALITY) {
      item.quality += 1;
    }
    if (item.sellIn < BACKSTAGE_DOUBLE_GAIN_THRESHOLD && item.quality < MAX_QUALITY) {
      item.quality += 1;
    }
    if (item.sellIn < BACKSTAGE_TRIPLE_GAIN_THRESHOLD && item.quality < MAX_QUALITY) {
      item.quality += 1;
    }

    item.sellIn -= 1;
    if (item.sellIn < 0) {
      item.quality -= item.quality;
    }
  }
}

export class SulfurasUpdater implements ItemUpdater {
  update(_item: Item): void {
    // Legendary items keep their sellIn and quality.
  }
}
