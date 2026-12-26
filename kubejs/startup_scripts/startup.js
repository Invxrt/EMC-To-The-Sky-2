StartupEvents.registry('item', event => {
    // N/A
    event.create('temp').texture('kubejs:item/animtest').displayName('Temp Item')
    // Mod Specific Cores
    event.create('create_core').texture('kubejs:item/cores/create').displayName('Create Nexus')
    event.create('mekanism_core').texture('kubejs:item/cores/mekanism').displayName('Mekanism Nexus')
    event.create('botania_core').texture('kubejs:item/cores/botania').displayName('Botania Nexus')
    event.create('immersiveengineering_core').texture('kubejs:item/temp').displayName('Immersive Engineering Nexus')
    event.create('draconicevolution_core').texture('kubejs:item/cores/draconic').displayName('Draconic Evolution Nexus')
    event.create('powah_core').texture('kubejs:item/cores/powah').displayName('Powah Nexus')
    event.create('oritech_core').texture('kubejs:item/temp').displayName('Oritech Nexus')
    event.create('ars_nouveau_core').texture('kubejs:item/temp').displayName('Ars Nouveau Nexus')
    event.create('flux_networks_core').texture('kubejs:item/temp').displayName('Flux Networks Nexus')
    event.create('jdt_core').texture('kubejs:item/cores/jdt').displayName('Just Dire Things Nexus')

    // Mod Specific Shards
    event.create('create_shard').texture('kubejs:item/shards/create').displayName('Create Shard')
    event.create('mekanism_shard').texture('kubejs:item/shards/mekanism').displayName('Mekanism Shard')
    event.create('botania_shard').texture('kubejs:item/shards/botania').displayName('Botania Shard')
    event.create('immersiveengineering_shard').texture('kubejs:item/temp').displayName('Immersive Engineering Shard')
    event.create('draconicevolution_shard').texture('kubejs:item/shards/draconic').displayName('Draconic Evolution Shard')
    event.create('powah_shard').texture('kubejs:item/shards/powah').displayName('Powah Shard')
    event.create('oritech_shard').texture('kubejs:item/temp').displayName('Oritech Shard')
    event.create('ars_nouveau_shard').texture('kubejs:item/temp').displayName('Ars Nouveau Shard')
    event.create('flux_networks_shard').texture('kubejs:item/temp').displayName('Flux Networks Shard')
    event.create('jdt_shard').texture('kubejs:item/shards/jdt').displayName('Just Dire Things Shard')

    
})
StartupEvents.registry('block', event => {
    event.create('compressed_grout').texture('kubejs:block/compressed_grout').displayName('Compressed Grout')
    event.create('compressed_iron_block').texture('kubejs:block/compressed_iron_block').displayName('Compressed Iron Block')
    event.create('compressed_gold_block').texture('kubejs:block/compressed_gold_block').displayName('Compressed Gold Block')
    event.create('compressed_diamond_block').texture('kubejs:block/compressed_diamond_block').displayName('Compressed Diamond Block')
    event.create('compressed_redstone_block').texture('kubejs:block/compressed_redstone_block').displayName('Compressed Redstone Block')
    event.create('compressed_coal_block').texture('kubejs:block/compressed_coal_block').displayName('Compressed Coal Block')
    event.create('compressed_copper_block').texture('kubejs:block/compressed_copper_block').displayName('Compressed Copper Block')
    event.create('compressed_nickel_block').texture('kubejs:block/compressed_nickel_block').displayName('Compressed Nickel Block')
    event.create('compressed_tin_block').texture('kubejs:block/compressed_tin_block').displayName('Compressed Tin Block')
    event.create('compressed_blaze_block').texture('kubejs:block/compressed_blaze_block').displayName('Compressed Blaze Block')

    event.create('tier_1_agglomerate').texture('kubejs:block/tier_1_agglomerate').displayName('Tier 1 Agglomerate')
    event.create('compressed_tier_1_agglomerate').texture('kubejs:block/compressed_tier_1_agglomerate').displayName('Compressed Tier 1 Agglomerate')
    event.create('tier_2_agglomerate').texture('kubejs:block/tier_2_agglomerate').displayName('Tier 2 Agglomerate')
    event.create('compressed_tier_2_agglomerate').texture('kubejs:block/compressed_tier_2_agglomerate').displayName('Compressed Tier 2 Agglomerate')

    event.create('tier_1_crafter_wall').texture('kubejs:block/tier_1_crafter_wall').displayName('Tier 1 Crafter Wall')
    event.create('tier_2_crafter_wall').texture('kubejs:block/tier_2_crafter_wall').displayName('Tier 2 Crafter Wall')
    event.create('tier_3_crafter_wall').texture('kubejs:block/tier_3_crafter_wall').displayName('Tier 3 Crafter Wall')
    event.create('nexus_factory_wall').texture('kubejs:block/nexus_factory_wall').displayName('Nexus Factory Wall')
})
StartupEvents.registry('fluid', event => {
    event.create('molten_grout').tint(0x878787).renderType(3).stillTexture('kubejs:block/thin_fluid_still').flowingTexture('kubejs:block/thin_fluid_flow').displayName('Molten Grout')
})
