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

const AGED_BRIE = 'Aged Brie';
const BACKSTAGE_PASSES = 'Backstage passes to a TAFKAL80ETC concert';
const SULFURAS = 'Sulfuras, Hand of Ragnaros';

const MIN_QUALITY = 0;
const MAX_QUALITY = 50;

const BACKSTAGE_SECOND_BONUS_SELL_IN_THRESHOLD = 11;
const BACKSTAGE_THIRD_BONUS_SELL_IN_THRESHOLD = 6;

abstract class ItemUpdater {
  update(item: Item): void {
    this.updateQuality(item);
    this.updateSellIn(item);
    if (this.isExpired(item)) {
      this.updateExpiredQuality(item);
    }
  }

  protected abstract updateQuality(item: Item): void;

  protected abstract updateExpiredQuality(item: Item): void;

  protected updateSellIn(item: Item): void {
    item.sellIn = item.sellIn - 1;
  }

  protected increaseQuality(item: Item): void {
    if (item.quality < MAX_QUALITY) {
      item.quality = item.quality + 1;
    }
  }

  protected decreaseQuality(item: Item): void {
    if (item.quality > MIN_QUALITY) {
      item.quality = item.quality - 1;
    }
  }

  private isExpired(item: Item): boolean {
    return item.sellIn < 0;
  }
}

class NormalItemUpdater extends ItemUpdater {
  protected updateQuality(item: Item): void {
    this.decreaseQuality(item);
  }

  protected updateExpiredQuality(item: Item): void {
    this.decreaseQuality(item);
  }
}

class AgedBrieUpdater extends ItemUpdater {
  protected updateQuality(item: Item): void {
    this.increaseQuality(item);
  }

  protected updateExpiredQuality(item: Item): void {
    this.increaseQuality(item);
  }
}

class BackstagePassUpdater extends ItemUpdater {
  protected updateQuality(item: Item): void {
    this.increaseQuality(item);

    if (item.sellIn < BACKSTAGE_SECOND_BONUS_SELL_IN_THRESHOLD) {
      this.increaseQuality(item);
    }
    if (item.sellIn < BACKSTAGE_THIRD_BONUS_SELL_IN_THRESHOLD) {
      this.increaseQuality(item);
    }
  }

  protected updateExpiredQuality(item: Item): void {
    item.quality = MIN_QUALITY;
  }
}

class SulfurasUpdater extends ItemUpdater {
  protected updateQuality(_item: Item): void {}

  protected updateExpiredQuality(_item: Item): void {}

  protected updateSellIn(_item: Item): void {}
}

const NORMAL_ITEM_UPDATER = new NormalItemUpdater();
const AGED_BRIE_UPDATER = new AgedBrieUpdater();
const BACKSTAGE_PASS_UPDATER = new BackstagePassUpdater();
const SULFURAS_UPDATER = new SulfurasUpdater();

function updaterFor(item: Item): ItemUpdater {
  switch (item.name) {
    case AGED_BRIE:
      return AGED_BRIE_UPDATER;
    case BACKSTAGE_PASSES:
      return BACKSTAGE_PASS_UPDATER;
    case SULFURAS:
      return SULFURAS_UPDATER;
    default:
      return NORMAL_ITEM_UPDATER;
  }
}

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    this.items.forEach((item) => updaterFor(item).update(item));
    return this.items;
  }
}
