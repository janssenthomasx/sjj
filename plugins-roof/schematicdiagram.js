/**
 * Module: SchematicDiagram
 * Original ID: 98786
 * Exports: SchematicDiagram
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SchematicDiagram = void 0;
var r = a(n(304883));
n(698605);
t.SchematicDiagram = function(e) {

    var t = e.data,
    n = e.id,
    a = t.className,
    o = t.imgUrl;
    return r.default.createElement("div", {

        id: n,
        className: "property-bar-switch-schematic-diagram ".concat(a  ||  "")
    }, r.default.createElement("img", {

    className: "property-bar-switch-schematic-diagram-img",
    src: o
}))
}
}
