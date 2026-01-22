/**
 * Module: RoofsDrawingSketch2dBuilder
 * Original ID: 1280
 * Exports: RoofsDrawingSketch2dBuilder
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.RoofsDrawingSketch2dBuilder = void 0;
const i = o(55256),
n = o(77756),
r = o(81283);
class a extends n.ExtraordinarySketch2dBuilder {

    updateAppendix() {

        this._completeUpdate()
    }
_completeUpdate() {

    this._sketch2d  &&  (this._sketch2d.faces = this._sketch2d.faces.filter((e => e.topos.includes(a.RegionTopoTag))), this.updateSketch2d(this._sketch2d))
}
static createSuperLargeBackground() {

    const e = 1e4,
    t = [{

            x: -1e4,
            y: e
        },
    {

        x: -1e4,
        y: -1e4
    },
{

    x: e,
    y: -1e4
},
{

    x: e,
    y: e
}],
o = {

    outer: new i.Loop(t).getAllCurves(),
    holes: []
};
return new r.ExtraordinaryBackground([o])
}
}
t.RoofsDrawingSketch2dBuilder = a,
a.RegionTopoTag = "region"
}
