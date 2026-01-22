/**
 * Module: ContinuousCurve2d
 * Original ID: 24194
 * Exports: ContinuousCurve2d, ContinuousCurve3d
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ContinuousCurve2d = t.ContinuousCurve3d = void 0;
const i = o(55256);
class n extends i.SmoothPoly3d {

    constructor(e) {

        const t = [];
        for (let o = 0; o < e.length; ++o) t.push(e[o].getStartVertex().getPoint()),
        o + 1  ==  e.length  &&  t.push(e[o].getEndVertex().getPoint());
        super(t),
        this._coedges = e,
        this._map = new Map;
        for (let t = 0; t < e.length; ++t) this._map.set(e[t].getEdge(), e[t])
    }
clone() {

    return new i.SmoothPoly3d(this.discrete())
}
getCoedges() {

    return this._coedges
}
isSeamDirection(e) {

    return e.getSameDirWithEdge()  ==  this._map.get(e.getEdge()).getSameDirWithEdge()
}
}
t.ContinuousCurve3d = n;
class r extends i.SmoothPoly2d {

    clone() {

        return new i.SmoothPoly2d(this.getPoints().slice())
    }
getSectorArea() {

    const e = this.getPoints();
    let t = 0;
    for (let o = 1; o < e.length; ++o) t  +=  e[o - 1].cross(e[o]);
    return .5 * t
}
}
t.ContinuousCurve2d = r
}
