/**
 * Module: WindowSill
 * Original ID: 36881
 * Exports: WindowSill
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WindowSill = void 0;
const i = o(65238);
class n extends i.ExtrudedBody {

    constructor(e, t, o, i) {

        super(e, t, o, i)
    }
onUpdate() {

    const e = this.entity.parameters;
    if (!e) return;
    const {

        points: t,
        edgeProfile: o,
        moldingIndices: i,
        secondMoldingIndices: n
    } = e;
if (!t) return;
t  &&  THREE.ShapeUtils.isClockWise(t)  &&  e.points.reverse(),
super.onUpdate();
const r = e => {

    if (e  &&  e.length > 1  &&  o) {

        const t = e.map((e => this.originalPoints[e])),
        i = {

            profile: o.profile,
            profileSizeX: o.XSize,
            profileSizeY: o.YSize
        };
    this._webCADDocument.addMolding(HSCore.Util.String.randomGUID(), [t], [t], {

        data: i
    }, 0, this.entity.parameters.moldingFlip)
}
};
r(i),
r(n)
}
}
t.WindowSill = n
}
