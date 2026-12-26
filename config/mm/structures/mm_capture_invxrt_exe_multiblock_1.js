// priority: 1
MMEvents.createStructures((event) => {
  event
    .create('mm:mm_capture_invxrt_exe_multiblock_1_structure')
    .controllerId('')
    .name('Captured Structure')
    .layout((a) => {
      a.layer([
        'AAA',
        'AAA',
        'AAA'
      ] )
      a.layer([
        'AFA',
        'D E',
        'ABA'
      ] )
      a.layer([
        'AAA',
        'AAA',
        'AAA'
      ] )
              .key('A', {
          block: 'kubejs:tier_1_crafter_wall',
        })
        .key('B', {
          block: 'mob_lib:item_input_hatch',
        })
        .key('D', {
          block: 'mob_lib:fluid_input_hatch',
        })
        .key('E', {
          block: 'to_the_sky_2_core:core_crafter_tier_1_controller',
          properties: [{ property: 'facing', value: 'east' }],
        })
        .key('F', {
          block: 'mob_lib:item_output_hatch',
        })
    });
});
