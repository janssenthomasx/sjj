/**
 * Module: ExtraordinaryWire
 * Original ID: 66805
 * Exports: ExtraordinaryWire
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ExtraordinaryWire = void 0;
const i = o(55256);
t.ExtraordinaryWire = class {

    constructor(e, t) {

        this._coedges = [],
        this._coedges = e,
        this.face = t
    }
get coedges() {

    return this._coedges
}
setCoedges(e) {

    this._coedges = e
}
toBuilderCurves(e) {

    return this.coedges.reduce(((t, o) => (e  &&  e.includes(o.edge)  ||  t.push({

        curve: o.isRev ? o.edge.curve.toMathCurve().reversed() : o.edge.curve.toMathCurve(),
        topo: `${
            o.topoName
        }`
}), t)), [])
}
toMathLoop() {

    const e = this.coedges.reduce(((e, t) => {

        const o = t.isRev ? t.edge.curve.toMathCurve().reversed() : t.edge.curve.toMathCurve();
        return e.push(o), e
    }), []);
return new i.Loop(e)
}
}
}
