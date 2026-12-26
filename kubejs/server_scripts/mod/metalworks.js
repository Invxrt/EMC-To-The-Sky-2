ServerEvents.recipes((event) => {
  event.remove({ output: "productivemetalworks:black_foundry_controller" });
  event.shaped(
    "productivemetalworks:black_foundry_controller",
    ["111", "121", "111"],
    {
      1: "productivemetalworks:fire_brick",
      2: "minecraft:furnace",
    },
  );
  // Compressed Grout to molten grout
  PMW.melt(event, "kubejs:compressed_grout", "kubejs:molten_grout", 250);
  // Molten Grout to Tier 1 Core Crafter Controller
  PMW.blockCast(
    event,
    'to_the_sky_2_core:core_crafter_tier_1_controller',
    "minecraft:stone",
    "kubejs:molten_grout",
    250,
  );
  PMW.blockCast(
    event,
    'kubejs:tier_1_crafter_wall',
    "minecraft:dirt",
    "kubejs:molten_grout",
    250,
  );
  PMW.blockCast(
    event,
    "minecraft:andesite",
    "minecraft:air",
    "kubejs:molten_grout",
    250,
  );
});
