ServerEvents.recipes(event =>{
    event.shaped('kubejs:compressed_grout', [
        '111',
        '222',
        '333'
    ], {
        1: 'minecraft:gravel',
        2: 'minecraft:sand',
        3: 'exdeorum:dust'
    })
	event.shaped('kubejs:tier_1_agglomerate', ['DDD','ABA','CCC'],	{'D': 'kubejs:compressed_iron_block',	'C': 'kubejs:compressed_copper_block', 'A': 'kubejs:compressed_coal_block', 'B': 'kubejs:compressed_redstone_block'})
    event.shapeless('kubejs:compressed_iron_block', [Item.of('minecraft:iron_block', 9)])
    event.shapeless('kubejs:compressed_copper_block', [Item.of('minecraft:copper_block', 9)])
    event.shapeless('kubejs:compressed_coal_block', [Item.of('minecraft:coal_block', 9)])
    event.shapeless('kubejs:compressed_redstone_block', [Item.of('minecraft:redstone_block', 9)])
    event.shapeless('kubejs:compressed_tier_1_agglomerate', [Item.of('kubejs:tier_1_agglomerate', 9)])
})
