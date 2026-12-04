import { Item, GildedRose } from '@/gilded-rose';

describe('Gilded Rose', () => {
  it('should foo', () => {
    const gildedRose = new GildedRose([new Item('foo', 0, 0)]);
    const items = gildedRose.updateQuality();
    expect(items[0].name).toBe('foo');
  });

  it('normal_item_decreases_sell_in_and_quality_by_one_before_expiration', () => {
    const item = new Item('+5 Dexterity Vest', 10, 20);
    const gildedRose = new GildedRose([item]);

    gildedRose.updateQuality();

    expect(item.sellIn).toBe(9);
    expect(item.quality).toBe(19);
  });

  it('normal_item_loses_two_quality_points_on_expiration', () => {
    const item = new Item('+5 Dexterity Vest', 0, 20);
    const gildedRose = new GildedRose([item]);

    gildedRose.updateQuality();

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(18);
  });

  it('normal_item_quality_does_not_drop_below_zero_after_expiration', () => {
    const item = new Item('+5 Dexterity Vest', 0, 1);
    const gildedRose = new GildedRose([item]);

    gildedRose.updateQuality();

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(0);
  });

  it('normal_item_keeps_zero_quality_before_expiration', () => {
    const item = new Item('+5 Dexterity Vest', 5, 0);
    const gildedRose = new GildedRose([item]);

    gildedRose.updateQuality();

    expect(item.sellIn).toBe(4);
    expect(item.quality).toBe(0);
  });

  it('aged_brie_gains_one_quality_point_before_expiration', () => {
    const item = new Item('Aged Brie', 5, 20);
    const gildedRose = new GildedRose([item]);

    gildedRose.updateQuality();

    expect(item.sellIn).toBe(4);
    expect(item.quality).toBe(21);
  });

  it('aged_brie_gains_two_quality_points_on_expiration', () => {
    const item = new Item('Aged Brie', 0, 20);
    const gildedRose = new GildedRose([item]);

    gildedRose.updateQuality();

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(22);
  });

  it('aged_brie_quality_does_not_exceed_fifty_on_expiration', () => {
    const item = new Item('Aged Brie', 0, 49);
    const gildedRose = new GildedRose([item]);

    gildedRose.updateQuality();

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(50);
  });

  it('sulfuras_always_keeps_its_sell_in_and_quality_at_eighty', () => {
    const item = new Item('Sulfuras, Hand of Ragnaros', 0, 80);
    const gildedRose = new GildedRose([item]);

    gildedRose.updateQuality();

    expect(item.sellIn).toBe(0);
    expect(item.quality).toBe(80);
  });

  it('backstage_pass_gains_one_quality_point_when_more_than_ten_days_remain', () => {
    const item = new Item('Backstage passes to a TAFKAL80ETC concert', 11, 20);
    const gildedRose = new GildedRose([item]);

    gildedRose.updateQuality();

    expect(item.sellIn).toBe(10);
    expect(item.quality).toBe(21);
  });

  it('backstage_pass_gains_two_quality_points_when_exactly_ten_days_remain', () => {
    const item = new Item('Backstage passes to a TAFKAL80ETC concert', 10, 20);
    const gildedRose = new GildedRose([item]);

    gildedRose.updateQuality();

    expect(item.sellIn).toBe(9);
    expect(item.quality).toBe(22);
  });

  it('backstage_pass_gains_two_quality_points_when_exactly_six_days_remain', () => {
    const item = new Item('Backstage passes to a TAFKAL80ETC concert', 6, 20);
    const gildedRose = new GildedRose([item]);

    gildedRose.updateQuality();

    expect(item.sellIn).toBe(5);
    expect(item.quality).toBe(22);
  });

  it('backstage_pass_gains_three_quality_points_when_exactly_five_days_remain', () => {
    const item = new Item('Backstage passes to a TAFKAL80ETC concert', 5, 20);
    const gildedRose = new GildedRose([item]);

    gildedRose.updateQuality();

    expect(item.sellIn).toBe(4);
    expect(item.quality).toBe(23);
  });

  it('backstage_pass_quality_does_not_exceed_fifty_when_exactly_five_days_remain', () => {
    const item = new Item('Backstage passes to a TAFKAL80ETC concert', 5, 49);
    const gildedRose = new GildedRose([item]);

    gildedRose.updateQuality();

    expect(item.sellIn).toBe(4);
    expect(item.quality).toBe(50);
  });

  it('backstage_pass_quality_drops_to_zero_after_the_concert', () => {
    const item = new Item('Backstage passes to a TAFKAL80ETC concert', 0, 20);
    const gildedRose = new GildedRose([item]);

    gildedRose.updateQuality();

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(0);
  });

  it('conjured_item_currently_degrades_like_a_normal_item_before_expiration', () => {
    const item = new Item('Conjured Mana Cake', 10, 20);
    const gildedRose = new GildedRose([item]);

    gildedRose.updateQuality();

    expect(item.sellIn).toBe(9);
    expect(item.quality).toBe(19);
  });

  it('conjured_item_currently_loses_two_quality_points_on_expiration', () => {
    const item = new Item('Conjured Mana Cake', 0, 20);
    const gildedRose = new GildedRose([item]);

    gildedRose.updateQuality();

    expect(item.sellIn).toBe(-1);
    expect(item.quality).toBe(18);
  });
});
