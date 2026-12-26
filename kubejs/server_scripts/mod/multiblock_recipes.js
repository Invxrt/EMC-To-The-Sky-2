ServerEvents.recipes((event) => {
  event.custom({
    type: "to_the_sky_2_core:core_crafter",
    tier: 1,
    fluids: [
      {
        amount: 1000,
        fluid: "minecraft:water",
      },
    ],
    ingredients: [
      {
        count: 1,
        ingredient: {
          item: "kubejs:compressed_grout",
        },
      },
    ],
    result: {
      count: 1,
      id: 'to_the_sky_2_core:tier_1_small_core',
    },
  }).id("Tier1CrafterRecipe");

  event.custom({
    type: "to_the_sky_2_core:core_crafter",
    tier: 2,
    fluids: [
      {
        amount: 1000,
        fluid: "minecraft:water",
      },
    ],
    ingredients: [
      {
        count: 1,
        ingredient: {
          item: "kubejs:compressed_tier_1_agglomerate",
        },
      },
    ],
    result: {
      count: 1,
      id: 'to_the_sky_2_core:tier_2_small_core',
    },
  }).id("Tier2CrafterRecipe");
});
