ServerEvents.recipes((event) => {
  event.shaped("kubejs:compressed_grout", ["111", "222", "333"], {
    1: "minecraft:gravel",
    2: "minecraft:sand",
    3: "exdeorum:dust",
  });
  event.shaped("kubejs:tier_1_agglomerate", ["DDD", "ABA", "CCC"], {
    D: "kubejs:compressed_iron_block",
    C: "kubejs:compressed_copper_block",
    A: "kubejs:compressed_coal_block",
    B: "kubejs:compressed_redstone_block",
  });
  event.shaped(Item.of('minecraft:crying_obsidian', 8),['111','121','111'], {
    1: 'minecraft:obsidian',
    2: 'minecraft:water_bucket'
  })
  event.shapeless("kubejs:compressed_iron_block", [
    Item.of("minecraft:iron_block", 9),
  ]);
  event.shapeless("kubejs:compressed_copper_block", [
    Item.of("minecraft:copper_block", 9),
  ]);
  event.shapeless("kubejs:compressed_coal_block", [
    Item.of("minecraft:coal_block", 9),
  ]);
  event.shapeless("kubejs:compressed_redstone_block", [
    Item.of("minecraft:redstone_block", 9),
  ]);
  event.shapeless("kubejs:compressed_tier_1_agglomerate", [
    Item.of("kubejs:tier_1_agglomerate", 9),
  ]);
  event.shaped("kubejs:tier_2_crafter_wall", ["121", "232", "121"], {
    1: 'minecraft:iron_block',
    2: 'minecraft:copper_block',
    3: 'minecraft:redstone_block'
  });
  event.shaped("to_the_sky_2_core:core_crafter_tier_2_controller", ['121', '232', '121'], {
    1: 'minecraft:iron_block',
    2: 'kubejs:tier_1_agglomerate',
    3: 'to_the_sky_2_core:core_crafter_tier_1_controller'
  }).id('CrafterTier2');
});
