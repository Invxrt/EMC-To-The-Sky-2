StartupEvents.registry('item', event => {
    // N/A
    event.create('temp').texture('kubejs:item/animtest').displayName('Temp Item')
    // Mod Specific Cores
    event.create('create_core').texture('kubejs:item/create_nexus').displayName('Create Nexus')
    event.create('mekanism_core').texture('kubejs:item/temp').displayName('Mekanism Core')
    event.create('ae2_core').texture('kubejs:item/temp').displayName('Applied Energistics 2 Core')
    event.create('botania_core').texture('kubejs:item/temp').displayName('Botania Core')
    event.create('immersiveengineering_core').texture('kubejs:item/temp').displayName('Immersive Engineering Core')
    event.create('draconicevolution_core').texture('kubejs:item/temp').displayName('Draconic Evolution Core')
    event.create('powah_core').texture('kubejs:item/temp').displayName('Powah Core')
    event.create('oritech_core').texture('kubejs:item/temp').displayName('Oritech Core')
    event.create('ars_nouveau_core').texture('kubejs:item/temp').displayName('Ars Nouveau Core')
    event.create('flux_networks_core').texture('kubejs:item/temp').displayName('Flux Networks Core')
    event.create('jdt_core').texture('kubejs:item/temp').displayName('Just Dire Things Core')

    // Mod Specific Shards
    event.create('create_shard').texture('kubejs:item/temp').displayName('Create Shard')
    event.create('mekanism_shard').texture('kubejs:item/temp').displayName('Mekanism Shard')
    event.create('ae2_shard').texture('kubejs:item/temp').displayName('Applied Energistics 2 Shard')
    event.create('botania_shard').texture('kubejs:item/temp').displayName('Botania Shard')
    event.create('immersiveengineering_shard').texture('kubejs:item/temp').displayName('Immersive Engineering Shard')
    event.create('draconicevolution_shard').texture('kubejs:item/temp').displayName('Draconic Evolution Shard')
    event.create('powah_shard').texture('kubejs:item/temp').displayName('Powah Shard')
    event.create('oritech_shard').texture('kubejs:item/temp').displayName('Oritech Shard')
    event.create('ars_nouveau_shard').texture('kubejs:item/temp').displayName('Ars Nouveau Shard')
    event.create('flux_networks_shard').texture('kubejs:item/temp').displayName('Flux Networks Shard')
    event.create('jdt_shard').texture('kubejs:item/temp').displayName('Just Dire Things Shard')

    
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
})
StartupEvents.registry('fluid', event => {
    event.create('molten_grout').tint(0x3F76E4).renderType(3).stillTexture('kubejs:block/thin_fluid_still').flowingTexture('kubejs:block/thin_fluid_flow').displayName('Molten Grout')
})
