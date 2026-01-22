/**
 * Module: CircleSelectorColorType
 * Original ID: 555330
 * Exports: ISizeType, IPropertyTreeNodeType, IDefaultSizeRange, CircleSelectorColorType
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ISizeType = t.IPropertyTreeNodeType = t.IDefaultSizeRange = t.CircleSelectorColorType = void 0;
t.CircleSelectorColorType = function(e) {

    return e.RED = "red",
    e.BLUE = "blue",
    e.GREEN = "green",
    e
}({
}),
t.IPropertyTreeNodeType = function(e) {

    return e.FLOAT = "FLOAT",
    e.INTEGER = "INTEGER",
    e.BOOLEAN = "BOOLEAN",
    e.STRING = "STRING",
    e.LABEL = "label",
    e.MATERIAL = "MATERIIAL",
    e.PROFILE = "PROFILE",
    e.MOLDING = "3c8b472e-f452-4bdc-a398-74c4047eddcc",
    e
}({
}),
t.IDefaultSizeRange = function(e) {

    return e[e.minSize = .001] = "minSize",
    e[e.maxSize = 9.999] = "maxSize",
    e
}({
}),
t.ISizeType = function(e) {

    return e.x = "x",
    e.y = "y",
    e.z = "z",
    e
}({
})
}
