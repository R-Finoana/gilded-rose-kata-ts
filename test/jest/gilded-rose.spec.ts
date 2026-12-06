import { Item, GildedRose } from '@/gilded-rose';

const update = (items: Item[]): Item[] => new GildedRose(items).updateQuality();

describe('Gilded Rose - tests de caractérisation', () => {
  // --- Articles normaux -----------------------------------------------------

  it('un article normal perd 1 point de qualite et 1 jour avant peremption', () => {
    const items = update([new Item('+5 Dexterity Vest', 10, 20)]);
    expect(items[0]).toEqual(new Item('+5 Dexterity Vest', 9, 19));
  });

  it('la qualite d un article normal ne devient jamais negative', () => {
    const items = update([new Item('+5 Dexterity Vest', 10, 0)]);
    expect(items[0]).toEqual(new Item('+5 Dexterity Vest', 9, 0));
  });

  it('un article normal perime perd 2 points de qualite par jour', () => {
    const items = update([new Item('+5 Dexterity Vest', 0, 10)]);
    expect(items[0]).toEqual(new Item('+5 Dexterity Vest', -1, 8));
  });

  it('un article normal perime a qualite 1 ne descend pas sous 0', () => {
    const items = update([new Item('+5 Dexterity Vest', 0, 1)]);
    expect(items[0]).toEqual(new Item('+5 Dexterity Vest', -1, 0));
  });

  // --- Aged Brie ------------------------------------------------------------

  it('Aged Brie gagne 1 point de qualite avant peremption', () => {
    const items = update([new Item('Aged Brie', 2, 0)]);
    expect(items[0]).toEqual(new Item('Aged Brie', 1, 1));
  });

  it('Aged Brie gagne 2 points de qualite apres peremption', () => {
    const items = update([new Item('Aged Brie', 0, 10)]);
    expect(items[0]).toEqual(new Item('Aged Brie', -1, 12));
  });

  it('la qualite de Aged Brie est plafonnee a 50', () => {
    const items = update([new Item('Aged Brie', 5, 50)]);
    expect(items[0]).toEqual(new Item('Aged Brie', 4, 50));
  });

  // --- Backstage passes -----------------------------------------------------

  it('Backstage passes gagne 1 point quand sellIn > 10', () => {
    const items = update([new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20)]);
    expect(items[0]).toEqual(new Item('Backstage passes to a TAFKAL80ETC concert', 14, 21));
  });

  it('Backstage passes gagne 2 points quand sellIn <= 10', () => {
    const items = update([new Item('Backstage passes to a TAFKAL80ETC concert', 10, 20)]);
    expect(items[0]).toEqual(new Item('Backstage passes to a TAFKAL80ETC concert', 9, 22));
  });

  it('Backstage passes gagne 3 points quand sellIn <= 5', () => {
    const items = update([new Item('Backstage passes to a TAFKAL80ETC concert', 5, 20)]);
    expect(items[0]).toEqual(new Item('Backstage passes to a TAFKAL80ETC concert', 4, 23));
  });

  it('Backstage passes tombe a 0 apres le concert', () => {
    const items = update([new Item('Backstage passes to a TAFKAL80ETC concert', 0, 20)]);
    expect(items[0]).toEqual(new Item('Backstage passes to a TAFKAL80ETC concert', -1, 0));
  });

  it('la qualite de Backstage passes est plafonnee a 50', () => {
    const items = update([new Item('Backstage passes to a TAFKAL80ETC concert', 5, 49)]);
    expect(items[0]).toEqual(new Item('Backstage passes to a TAFKAL80ETC concert', 4, 50));
  });

  // --- Sulfuras -------------------------------------------------------------

  it('Sulfuras ne perd ni qualite ni jour', () => {
    const items = update([new Item('Sulfuras, Hand of Ragnaros', 5, 80)]);
    expect(items[0]).toEqual(new Item('Sulfuras, Hand of Ragnaros', 5, 80));
  });

  it('Sulfuras garde inchangee une qualite differente de 80 (comportement observe)', () => {
    const items = update([new Item('Sulfuras, Hand of Ragnaros', 5, 40)]);
    expect(items[0]).toEqual(new Item('Sulfuras, Hand of Ragnaros', 5, 40));
  });

  // --- Conjured (non implemente dans le code actuel) ------------------------

  it('Conjured se degrade comme un article normal (fonctionnalite absente)', () => {
    const items = update([new Item('Conjured Mana Cake', 10, 10)]);
    expect(items[0]).toEqual(new Item('Conjured Mana Cake', 9, 9));
  });

  // --- Comportements transverses --------------------------------------------

  it('le nom est compare de facon sensible a la casse', () => {
    const items = update([new Item('aged brie', 10, 10)]);
    expect(items[0]).toEqual(new Item('aged brie', 9, 9));
  });

  it('un inventaire vide renvoie un tableau vide', () => {
    expect(update([])).toEqual([]);
  });

  it('updateQuality renvoie le meme tableau que celui fourni', () => {
    const items = [new Item('+5 Dexterity Vest', 10, 20)];
    const rose = new GildedRose(items);
    expect(rose.updateQuality()).toBe(items);
  });

  it('plusieurs articles sont mis a jour independamment en un seul appel', () => {
    const items = update([
      new Item('+5 Dexterity Vest', 10, 20),
      new Item('Aged Brie', 2, 0),
      new Item('Sulfuras, Hand of Ragnaros', 0, 80),
    ]);
    expect(items).toEqual([
      new Item('+5 Dexterity Vest', 9, 19),
      new Item('Aged Brie', 1, 1),
      new Item('Sulfuras, Hand of Ragnaros', 0, 80),
    ]);
  });
});
