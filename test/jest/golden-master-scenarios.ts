import { Item, GildedRose } from '../../app/gilded-rose';

export const DAYS = 3;

type Scenario = {
  name: string;
  create: () => Item[];
};

export const SCENARIOS: Scenario[] = [
  {
    name: 'articles normaux',
    create: () => [
      new Item('+5 Dexterity Vest', 10, 20),
      new Item('Elixir of the Mongoose', 5, 7),
      new Item('Normal item expiring soon', 1, 10),
      new Item('Normal item already expired', 0, 10),
      new Item('Normal item at zero quality', 3, 0),
    ],
  },
  {
    name: 'Aged Brie',
    create: () => [
      new Item('Aged Brie', 2, 0),
      new Item('Aged Brie already expired', 0, 10),
      new Item('Aged Brie near cap', 3, 49),
      new Item('Aged Brie capped', 5, 50),
    ],
  },
  {
    name: 'Backstage passes',
    create: () => [
      new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20),
      new Item('Backstage passes to a TAFKAL80ETC concert', 10, 20),
      new Item('Backstage passes to a TAFKAL80ETC concert', 5, 20),
      new Item('Backstage passes to a TAFKAL80ETC concert', 1, 20),
      new Item('Backstage passes to a TAFKAL80ETC concert', 0, 20),
      new Item('Backstage passes near cap', 5, 49),
    ],
  },
  {
    name: 'Sulfuras',
    create: () => [
      new Item('Sulfuras, Hand of Ragnaros', 5, 80),
      new Item('Sulfuras, Hand of Ragnaros', 0, 80),
      new Item('Sulfuras, Hand of Ragnaros', 5, 40),
    ],
  },
  {
    name: 'Conjured (non implemente)',
    create: () => [
      new Item('Conjured Mana Cake', 3, 6),
      new Item('Conjured Mana Cake', 0, 6),
    ],
  },
  {
    name: 'inventaire mixte',
    create: () => [
      new Item('+5 Dexterity Vest', 10, 20),
      new Item('Aged Brie', 2, 0),
      new Item('Elixir of the Mongoose', 5, 7),
      new Item('Sulfuras, Hand of Ragnaros', 0, 80),
      new Item('Backstage passes to a TAFKAL80ETC concert', 10, 49),
      new Item('Backstage passes to a TAFKAL80ETC concert', 5, 49),
      new Item('Conjured Mana Cake', 3, 6),
    ],
  },
];

export function renderGoldenMaster(): string {
  return SCENARIOS.map((scenario) => {
    const items = scenario.create();
    const rose = new GildedRose(items);
    const lines: string[] = [`=== scenario: ${scenario.name} ===`];

    for (let day = 0; day <= DAYS; day++) {
      lines.push(`-------- day ${day} --------`);
      lines.push('name, sellIn, quality');
      items.forEach((item) => {
        lines.push(`${item.name}, ${item.sellIn}, ${item.quality}`);
      });
      lines.push('');
      if (day < DAYS) {
        rose.updateQuality();
      }
    }

    return lines.join('\n');
  }).join('\n');
}
