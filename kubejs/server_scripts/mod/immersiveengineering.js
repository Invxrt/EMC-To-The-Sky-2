ServerEvents.recipes((event) => {
  // metal_press: (result, input, mold, energy)
  event.custom({
    type: "immersiveengineering:metal_press",
    energy: 2400,
    input: {
      item: "kubejs:compressed_tier_1_agglomerate",
    },
    mold: "immersiveengineering:mold_plate",
    result: {
      item: "to_the_sky_2_core:tier_2_small_core",
    },
  });
});
