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
    .id("smelly");
});
