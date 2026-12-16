// requires: quark

// ---------------------- //
// Bulk loottable changes //
// ---------------------- //

console.info("Loot Tables loaded")


LootJS.modifiers((event) => {
    event.addBlockModifier("tfc:plant/moss").removeLoot("tfc:plant/moss").randomChance(0.25).addLoot("quark:moss_paste")
})