const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASS = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';

const BACKSTAGE_DOUBLE_GAIN_THRESHOLD = 11;
const BACKSTAGE_TRIPLE_GAIN_THRESHOLD = 6;

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;

export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (const item of this.items) {
      if (item.name === SULFURAS) {
        continue;
      }
      if (item.name === AGED_BRIE) {
        this.updateAgedBrie(item);
      } else if (item.name === BACKSTAGE_PASS) {
        this.updateBackstagePass(item);
      } else {
        const dailyQualityLoss = item.name.startsWith('Conjured ') ? 2 : 1;
        this.updateDegradingItem(item, dailyQualityLoss);
      }
    }

    return this.items;
  }

  private updateDegradingItem(item: Item, dailyQualityLoss: number) {
    this.decreaseQuality(item, dailyQualityLoss);
    item.sellIn -= 1;
    if (item.sellIn < 0) {
      this.decreaseQuality(item, dailyQualityLoss);
    }
  }

  private decreaseQuality(item: Item, points: number) {
    if (item.quality > MIN_QUALITY) {
      item.quality -= points === 1 ? points : Math.min(item.quality, points);
    }
  }

  private updateAgedBrie(item: Item) {
    if (item.quality < MAX_QUALITY) {
      item.quality += 1;
    }

    item.sellIn -= 1;
    if (item.sellIn < 0 && item.quality < MAX_QUALITY) {
      item.quality += 1;
    }
  }

  private updateBackstagePass(item: Item) {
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
