/**
 * Module: LayerSketchUtil
 * Original ID: 44783
 * Exports: LayerSketchUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LayerSketchUtil = void 0;
const i = o(81283),
n = o(39593),
r = o(59256);
class a {

    static createLayerSketch2dData(e) {

        const t = r.TgSlabUtil.getLayerFloorSlabPaths(e);
        if (0   == =  t.length) return;
        const o = t.map((e => ({

            outer: e.outer,
            holes: []
        })));
    return {

        background: new i.ExtraordinaryBackground(o),
        holes: e.slabSketch2dHoles ? e.slabSketch2dHoles.map((e => {

            const t = e.loop.getAllCurves().map((e => ({

                curve: e
            })));
        return {

            id: e.id,
            outer: t,
            holes: [],
            topo: `-1_${
                a.HoleTopoTag
            }`
    }
})) : [],
guideLines: e.slabSketch2dGuildLines.map((e => n.ExtraordinaryGuideline.create(e.curve, e.fromAnchor, e.endAnchor, e.type)))
}
}
}
t.LayerSketchUtil = a,
a.HoleTopoTag = "slabhole"
}
