/**
 * Module: ExtraordinaryFace2d
 * Original ID: 9852
 * Exports: ExtraordinaryFace2d
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExtraordinaryFace2d = void 0;
const i = o(55256),
n = o(71518),
r = o(66805);
class a extends n.ExtraordinarySketchBase {

    constructor(e) {

        super(e),
        this._outerLoop = new r.ExtraordinaryWire([], this),
        this._innerLoops = [],
        this.topos = []
    }
get outerLoop() {

    return this._outerLoop
}
setOuterLoop(e) {

    e.face = this,
    this._outerLoop = e
}
get innerLoops() {

    return this._innerLoops
}
setInnerLoops(e) {

    e.forEach((e => {

        e.face = this
    })),
this._innerLoops = e
}
toBuilderRegion(e) {

    const t = this.outerLoop.toBuilderCurves(e),
    o = this.innerLoops.map((t => t.toBuilderCurves(e)));
    return {

        outer: this.outerLoop.toMathLoop().isAnticlockwise() ? t : this._reverseBuilderCurve(t),
        holes: o.map(((e, t) => this.innerLoops[t].toMathLoop().isAnticlockwise() ? this._reverseBuilderCurve(e) : e)),
        topo: `${
            this.id
        }_${
        this.topoName ? this.topoName : "null"
    }`
}
}
toMathPolygon() {

    const e = this.outerLoop.toMathLoop();
    e.isAnticlockwise()  ||  e.reverse();
    const t = this.innerLoops.map((e => {

        const t = e.toMathLoop();
        return t.isAnticlockwise()  &&  t.reverse(), t
    }));
return new i.Polygon([e, ...t])
}
toPolygon() {

    const e = this.outerLoop.toMathLoop();
    return e.isAnticlockwise()  ||  e.reverse(),
    {

        outer: e.getAllCurves(),
        holes: this.innerLoops.map((e => {

            const t = e.toMathLoop();
            return t.isAnticlockwise()  &&  t.reverse(), t.getAllCurves()
        }))
}
}
get topoName() {

    return this.topos.length ? this.topos.join(":") : void 0
}
replaceTopoName(e, t) {

    const o = [],
    i = new Set;
    this.topos.forEach((n => {

        let r = n;
        n   == =  e  &&  (r = t), i.has(r)  ||  (i.add(r), o.push(r))
    })),
this.topos = o
}
_reverseBuilderCurve(e) {

    const t = [];
    for (let o = e.length - 1; o  >=  0; --o) {

        const i = e[o];
        t.push({

            curve: i.curve.reversed(),
            topo: i.topo
        })
}
return t
}
static decodeTopoName(e) {

    if ("background"   == =  e) return {

        faceId: -1,
        topoName: "background"
    };
const t = e.split("_");
return {

    faceId: parseInt(t[0]),
    topoName: "null"   == =  t[1] ? void 0 : t[1]
}
}
}
t.ExtraordinaryFace2d = a
}
