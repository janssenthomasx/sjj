/**
 * Module: ExtraordinaryBackground
 * Original ID: 81283
 * Exports: ExtraordinaryBackground
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExtraordinaryBackground = void 0,
t.ExtraordinaryBackground = class {

    constructor(e) {

        this._regions = e
    }
get regions() {

    return this._regions.map((e => ({

        outer: e.outer.map((e => e.clone())),
        holes: e.holes.map((e => e.map((e => e.clone()))))
    })))
}
setRegions(e) {

    this._regions = e
}
toBuilderRegions() {

    return this.regions.map(((e, t) => ({

        outer: e.outer.map(((e, o) => ({

            curve: e,
            topo: `background_outer_${
                t
            }_${
            o
        }`
}))),
holes: e.holes.map(((e, o) => e.map(((e, i) => ({

    curve: e,
    topo: `background_hole_${
        t
    }_${
    o
}_${
i
}`
}))))),
topo: "background"
})))
}
}
}
