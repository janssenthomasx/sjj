/**
 * Module: SlabRegion
 * Original ID: 91579
 * Exports: SlabExtrudeType, SlabRegion
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SlabExtrudeType = t.SlabRegion = void 0;
const i = o(99827),
n = o(74386),
r = o(88992);
var a;
! function (e) {

    e.Side = "side"
}(a  ||  (a = {
})),
t.SlabExtrudeType = a;
class s extends i.Region {

    constructor(e, t) {

        super(e),
        this._layer = t
    }
static create(e, t, o, i) {

    const n = new s(e, o);
    return n.coEdgePath = t,
    n.linkWallIds = i,
    n
}
extrudeBody() {

    const e = this._layer.slabThickness;
    super.extrudeBody(-e, 0);
    let t = 0;
    this.shellWrapper.sideFaces.forEach((e => e.forEach((e => {

        t++;
        const o = new n.SlabTopoFace(e, new r.TopoName("", a.Side, t), this.linkWallIds);
        this.topoFaces.push(o)
    }))))
}
clone() {

    const e = s.create(this.id, {

        outer: this.coEdgePath.outer.map((e => e.clone())),
        holes: this.coEdgePath.holes.map((e => e.map((e => e.clone()))))
    }, this._layer, this.linkWallIds.slice());
return e.shellWrapper = this.shellWrapper,
e.topoFaces = this.topoFaces.slice(),
e
}
mirror(e) {

    this.coEdgePath.outer.forEach((t => {

        t.curve.transform(e.matrix3), t.curve.reverse()
    })),
this.coEdgePath.outer.reverse(),
this.coEdgePath.holes.forEach((t => {

    t.forEach((t => {

        t.curve.transform(e.matrix3), t.curve.reverse()
    })), t.reverse()
}))
}
translate(e) {

    this.coEdgePath.outer.forEach((t => {

        t.curve.translate(e)
    })),
this.coEdgePath.holes.forEach((t => {

    t.forEach((t => {

        t.curve.translate(e)
    }))
}))
}
}
t.SlabRegion = s
}
