ServerEvents.recipes((event) => {
  // BIO Output
  event.shaped(Item.of("minecraft:kelp"), ["111", " 1 ", "   "], {
    1: 'resource_capsules:bio_capsule',
  });
  // Nether Catalyst Recipe Change
  event.remove({output: "resource_capsules:nether_catalyst"});
  event.shaped(Item.of("resource_capsules:nether_catalyst"), ["121", "232", "121"], {
    1: 'minecraft:nether_brick',
    2: 'minecraft:soul_sand',
    3: 'to_the_sky_2_core:tier_1_small_core',
  });
  // End Catalyst Recipe Change
  event.remove({output: "resource_capsules:end_catalyst"});
  event.shaped(Item.of("resource_capsules:end_catalyst"), ["121", "232", "121"], {
    1: 'minecraft:ender_pearl',
    2: 'minecraft:end_stone',
    3: 'to_the_sky_2_core:tier_1_small_core',
  });
  event.shaped('draconicevolution:draconium_dust', ['   ',' 1 ','   '], {
    1: 'resource_capsules:end_advanced_capsule'
  })
  event.shaped('minecraft:dragon_breath', ['111','   ','111'], {
    1: 'resource_capsules:end_advanced_capsule'
  })

  // Tier 1 Mini Output
  event.shaped(Item.of("create:copper_nugget", 3), ["   ", "111", "   "], {
    1: "to_the_sky_2_core:tier_1_small_shard",
  });
  event.shaped(Item.of("minecraft:coal", 3), ["1 1", " 1 ", "1 1"], {
    1: "to_the_sky_2_core:tier_1_small_shard",
  });
  event.shaped(Item.of("minecraft:iron_nugget", 3), ["   ", "11 ", "  1"], {
    1: "to_the_sky_2_core:tier_1_small_shard",
  });
  event.shaped(Item.of("minecraft:bone_meal", 1), ["   ", " 1 ", "   "], {
    1: "to_the_sky_2_core:tier_1_small_shard",
  });
  event.shaped(Item.of("alltheores:tin_nugget", 3), [" 1 ", " 1 ", " 1 "], {
    1: "to_the_sky_2_core:tier_1_small_shard",
  });
  event.shaped(Item.of("minecraft:redstone", 3), ["111", "1 1", "111"], {
    1: "to_the_sky_2_core:tier_1_small_shard",
  });

  // Tier 2 Mini Output
  event.shaped(Item.of("minecraft:gold_nugget", 3), ["   ", "111", "   "], {
    1: "to_the_sky_2_core:tier_2_small_shard",
  });
  event.shaped(Item.of("minecraft:lapis_lazuli", 3), ["1 1", " 1 ", "1 1"], {
    1: "to_the_sky_2_core:tier_2_small_shard",
  });
  event.shaped(Item.of("minecraft:diamond", 1), ["111", "111", "111"], {
    1: "to_the_sky_2_core:tier_2_small_shard",
  });
  event.shaped(Item.of("alltheores:silver_nugget", 3), [" 1 ", " 1 ", " 1 "], {
    1: "to_the_sky_2_core:tier_2_small_shard",
  });
  event.shaped(Item.of("alltheores:nickel_nugget", 3), ["   ", " 1 ", "   "], {
    1: "to_the_sky_2_core:tier_2_small_shard",
  });
  event.shaped(Item.of("alltheores:osmium_nugget", 3), ["1 1", "1 1", "1 1"], {
    1: "to_the_sky_2_core:tier_2_small_shard",
  });
  event.shaped(Item.of("create:zinc_nugget", 3), [" 1 ", "111", " 1 "], {
    1: "to_the_sky_2_core:tier_2_small_shard",
  });
});
