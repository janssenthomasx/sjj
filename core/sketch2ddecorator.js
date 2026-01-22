/**
 * Module: Sketch2dDecorator
 * Original ID: 23472
 * Exports: Sketch2dDecorator
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Sketch2dDecorator = void 0;
const i = o(34927),
n = o(96415);
t.Sketch2dDecorator = class {

    constructor(e) {

        this._sketch2d = e
    }
getFace2dsCurves(e) {

    const t = new Set;
    return e.forEach((e => {

        e.getAllCurves().forEach((e => {

            t.add(e)
        }))
})),
Array.from(t)
}
getFace2dsPoints(e) {

    const t = new Set;
    return e.forEach((e => {

        e.getAllPoints().forEach((e => {

            t.add(e)
        }))
})),
Array.from(t)
}
updateFace2dsPosition(e, t, o) {

    const r = this.getFace2dsCurves(e),
    a = [];
    for (const e of r.slice()) {

        if (e.from  &&  e.from.parents)
        for (const t of Object.values(e.from.parents).slice()) t instanceof i.CircleArc2d  &&  (t.calSagitta(), a.push(t));
        if (e.to  &&  e.to.parents)
        for (const t of Object.values(e.to.parents).slice()) t instanceof i.CircleArc2d  &&  (t.calSagitta(), a.push(t))
    }
this.getFace2dsPoints(e).forEach((e => {

    e.set(e.x + t, e.y + o)
})),
r.forEach((e => {

    (e instanceof n.Circle2d  ||  e instanceof i.CircleArc2d)  &&  (e.center = {

        x: e.center.x + t,
        y: e.center.y + o
    })
}));
for (const e of a) e.updateCenterRadiusInfo()
}
}
}
