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

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    this.items.forEach((item) => this.updateItem(item));
    return this.items;
  }

  private updateItem(item: Item): void {
    if (this.qualityIncreasesWithAge(item)) {
      this.increaseQuality(item);
      if (this.isBackstagePass(item)) {
        this.applyBackstageBonus(item);
      }
    } else {
      this.decreaseQuality(item);
    }

    if (!this.isSulfuras(item)) {
      item.sellIn = item.sellIn - 1;
    }

    if (this.isExpired(item)) {
      this.applyExpiredItemBehaviour(item);
    }
  }

  private applyExpiredItemBehaviour(item: Item): void {
    if (this.isBackstagePass(item)) {
      item.quality = MIN_QUALITY;
    } else if (this.isAgedBrie(item)) {
      this.increaseQuality(item);
    } else {
      this.decreaseQuality(item);
    }
  }

  private applyBackstageBonus(item: Item): void {
    if (item.sellIn < BACKSTAGE_SECOND_BONUS_SELL_IN_THRESHOLD) {
      this.increaseQuality(item);
    }
    if (item.sellIn < BACKSTAGE_THIRD_BONUS_SELL_IN_THRESHOLD) {
      this.increaseQuality(item);
    }
  }

  private increaseQuality(item: Item): void {
    if (item.quality < MAX_QUALITY) {
      item.quality = item.quality + 1;
    }
  }

  private decreaseQuality(item: Item): void {
    if (this.isSulfuras(item)) {
      return;
    }
    if (item.quality > MIN_QUALITY) {
      item.quality = item.quality - 1;
    }
  }

  private qualityIncreasesWithAge(item: Item): boolean {
    return this.isAgedBrie(item) || this.isBackstagePass(item);
  }

  private isExpired(item: Item): boolean {
    return item.sellIn < 0;
  }

  private isAgedBrie(item: Item): boolean {
    return item.name === AGED_BRIE;
  }

  private isBackstagePass(item: Item): boolean {
    return item.name === BACKSTAGE_PASSES;
  }

  private isSulfuras(item: Item): boolean {
    return item.name === SULFURAS;
  }
}
