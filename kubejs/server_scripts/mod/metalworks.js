ServerEvents.recipes(event =>{
    // Compressed Grout to molten grout
    PMW.melt(event, 'kubejs:compressed_grout', 'kubejs:molten_grout', 250)
    // Molten Grout to Tier 1 Small Core
    PMW.itemCast(event, 'to_the_sky_2_core:tier_1_small_core', 'minecraft:air', 'kubejs:molten_grout', 250)
})
