import {
  AgedBrieUpdater,
  BackstagePassUpdater,
  ConjuredItemUpdater,
  NormalItemUpdater,
  SulfurasUpdater,
} from './item-updaters';
import type { ItemUpdater } from './item-updaters';

const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASS = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';

const agedBrieUpdater = new AgedBrieUpdater();
const backstagePassUpdater = new BackstagePassUpdater();
const conjuredItemUpdater = new ConjuredItemUpdater();
const normalItemUpdater = new NormalItemUpdater();
const sulfurasUpdater = new SulfurasUpdater();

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
      this.updaterFor(item).update(item);
    }

    return this.items;
  }

  private updaterFor(item: Item): ItemUpdater {
    switch (item.name) {
      case AGED_BRIE:
        return agedBrieUpdater;
      case BACKSTAGE_PASS:
        return backstagePassUpdater;
      case SULFURAS:
        return sulfurasUpdater;
      default:
        return item.name.startsWith('Conjured ') ? conjuredItemUpdater : normalItemUpdater;
    }
  }
}
