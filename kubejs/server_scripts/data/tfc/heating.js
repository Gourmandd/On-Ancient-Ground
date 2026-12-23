
ServerEvents.recipes(event => {

    let datagen = Datagen(event).terraFirmaCraftRecipes()

    let COPPER_ITEMS = [
        { tag: `modpack:copper_shingles`, fluid_amount: 50, id: `modpack:heating/melting/copper_shingles` },
        { tag: `modpack:copper_shingle_stairs`, fluid_amount: 25, id: `modpack:heating/melting/copper_shingle_stairs` },
        { tag: `modpack:copper_shingle_slabs`, fluid_amount: 25, id: `modpack:heating/melting/copper_shingle_slabs` },
        { tag: `modpack:copper_tiles`, fluid_amount: 50, id: `modpack:heating/melting/copper_tiles` },
        { tag: `modpack:copper_tile_stairs`, fluid_amount: 25, id: `modpack:heating/melting/copper_tile_stairs` },
        { tag: `modpack:copper_tile_slabs`, fluid_amount: 25, id: `modpack:heating/melting/copper_tile_slabs` },
        //{ tag: `modpack:cut_copper_roofs`, fluid_amount: 25, id: `modpack:heating/melting/cut_copper_roofs` },
        { tag: `modpack:cut_copper_blocks`, fluid_amount: 50, id: `modpack:heating/melting/cut_copper_blocks` },
        { tag: `modpack:cut_copper_stairs`, fluid_amount: 25, id: `modpack:heating/melting/cut_copper_stairs` },
        { tag: `modpack:cut_copper_slabs`, fluid_amount: 25, id: `modpack:heating/melting/cut_copper_slabs` },
        { tag: `modpack:copper_shutters`, fluid_amount: 50, id: `modpack:heating/melting/copper_shutters` }
    ]

    COPPER_ITEMS.forEach(entry => {
        datagen.heating(
            null,
            outputOf(IO_TYPE.FLUID, `tfc:metal/copper`, entry.fluid_amount),
            inputOf(IO_TYPE.ITEM_TAG, entry.tag, 1),
            global.MELTING_POINTS["copper"]
        )
            .id(entry.id)
            .generate()
    })
})
