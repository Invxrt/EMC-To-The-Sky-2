ServerEvents.recipes((event) => {
  // Progression Recipes
  event.shaped(Item.of('immersiveengineering:heavy_engineering', 1), ['ABA', 'BCB', 'ABA'], {
    A: 'immersiveengineering:sheetmetal_steel',
    B: 'immersiveengineering:component_steel',
    C: 'alltheores:steel_block'
  });
});
