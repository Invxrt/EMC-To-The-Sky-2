ServerEvents.recipes((event) => {
  // Tier 1 Mini Output
  event.shaped(Item.of("alltheores:copper_nugget", 3), ["   ", "111", "   "], {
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
});
