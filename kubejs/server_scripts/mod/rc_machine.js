ServerEvents.recipes((event) => {
  // ADD CORES TO MACHINES
  event
    .custom({
      type: "resource_capsules:resource_gen_tier_1",
      ingredients: [
        {
          item: "to_the_sky_2_core:tier_1_small_core",
        },
      ],
      result: {
        count: 1,
        id: "to_the_sky_2_core:tier_1_small_shard",
      },
    })
    .id("Tier1Process");

    event.remove({output: "resource_capsules:resource_gen_tier_2"});
    event.shaped(Item.of("resource_capsules:resource_gen_tier_2"), ["111", "131", "111"], {
      1: "kubejs:tier_1_agglomerate",
      3: "resource_capsules:resource_gen_tier_1",
    }).id("Tier2Recipe");

    event
    .custom({
      type: "resource_capsules:resource_gen_tier_2",
      ingredients: [
        {
          item: "to_the_sky_2_core:tier_2_small_core",
        },
      ],
      result: {
        count: 1,
        id: "to_the_sky_2_core:tier_2_small_shard",
      },
    })
    .id("Tier2Process");
    
});
