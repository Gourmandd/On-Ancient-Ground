// to be ported to the mod.

ServerEvents.recipes(event => {

    let datagen = Datagen(event).recipe()
    const ITEM = IO_TYPE.ITEM

    const PROCESSING_TIME = 200

    const PROCESSING_TIME_HARD = 400

    // Tag was removed, lets replace it with our own at some point.
    /*
    global.TFC_MAKES_DYE_TAGS.forEach(colour =>{

        datagen.createMilling(outputOf(ITEM, `minecraft:${colour}_dye`, 2, 1), inputOf(IO_TYPE.ITEM_TAG, `#tfc:makes_${colour}_dye`, 1))
            .id(`modpack:milling/dye/${colour}`)
            .processingTime(PROCESSING_TIME)
            .generate()
    })
    */

    global.TFC_FLOUR_TYPES.forEach(type => {

        datagen.createMilling(outputOf(ITEM, `tfc:food/${type}_flour`, 1, 1), inputOf(ITEM, `tfc:food/${type}_grain`, 1))
            .id(`${mod_id}:milling/flour/${type}`)
            .processingTime(PROCESSING_TIME)
            .generate()
    })
})
