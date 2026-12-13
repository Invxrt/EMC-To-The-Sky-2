StartupEvents.registry('item', event => {
    // N/A
    event.create('temp').texture('kubejs:item/animtest').displayName('Temp Item')
    // Mod Specific Cores
    event.create('create_core').texture('kubejs:item/temp').displayName('Create Core')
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
    event.create('thermal_shard').texture('kubejs:item/temp').displayName('Thermal Shard')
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
})
StartupEvents.registry('fluid', event => {
    event.create('molten_grout').thickTexture(0x353535).bucketColor(0x353535).displayName('Molten Grout')
})
