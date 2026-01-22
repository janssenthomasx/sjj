/**
 * Module: WallFaceAssemblyDecorator
 * Original ID: 78451
 * Exports: WallFaceAssemblyDecorator
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallFaceAssemblyDecorator = void 0;
const i = o(55256),
n = o(62266),
r = o(65122),
a = o(82400);
t.WallFaceAssemblyDecorator = class {

    constructor(e) {

        this._wfa = e
    }
getWFALimitedXSize() {

    const e = this._wfa.backgroundWalls;
    let t = 1 / 0,
    o = 0;
    const i = this._wfa.xSize;
    for (const n of e) {

        const {

            minValue: e,
            maxValue: a
        } = new r.NCPBackgroundWallBaseDecorator(n).getXSizeLimit(),
    s = n.XSize,
    l = s / i,
    c = a / 1e3 - s,
    d = s - e / 1e3;
    if (c  >=  0) {

        const e = i + c / l;
        e  <=  t  &&  (t = e)
    }
if (d  >=  0) {

    const e = i - d / l;
    e  >=  o  &&  (o = e)
}
}
return {

    maxXSize: t,
    minXSize: o
}
}
getWFAProductData(e) {

    const {

        xSize: t,
        ySize: o,
        zSize: a,
        z: s,
        wallFace: l,
        associatedContents: c
    } = this._wfa,
d = this.getFaceLocalCoordinate(l).getWorldToLocalMatrix(),
h = new i.Box3;
e.forEach((e => e.rawPath.outer.forEach((e => h.union(e.transformed(d).getBoundingBox())))));
const u = h.min,
g = c.map((e => {

    var t;
    const o = new i.Vector3(e.x, e.y, e.z).transformed(d).subtracted(u).toXYZ();
    let a = {
    };
return e instanceof n.NCPBackgroundWallBase ? a = null  ! ==   (t = new r.NCPBackgroundWallBaseDecorator(e).dump(u))  &&  void 0  ! ==   t ? t : {
} : e instanceof n.Opening ? a = new n.OpeningDecorator(e).dump() : e instanceof n.ParametricOpening  &&  (a = new n.PODecorator(e).dump()), {

seekId: e.seekId,
recordData: a,
position: o
}
})),
p = h.getSize(),
{

    x: f,
    y: m,
    z: y
} = p,
{

    maxXSize: _,
    minXSize: C
} = this.getWFALimitedXSize();
return {

    xSize: t,
    ySize: o,
    zSize: a,
    z: s,
    originalSpaceXLength: f,
    originalSpaceYLength: m,
    originalSpaceZLength: y,
    assets: g,
    maxXSize: _,
    minXSize: C
}
}
getWallFaceAssemblyParent(e) {

    let t;
    const o = a.LayerUtil.getEntityLayer(e);
    return o  &&  o instanceof n.Layer  &&  o.forEachWallFaceAssembly((o => {

        o.associatedIds.includes(e.id)  &&  (t = o)
    })),
t
}
isValidChild(e) {

    return e instanceof n.NCPBackgroundWallBase  ||  e instanceof n.Door  ||  e instanceof n.Window  ||  e instanceof n.BayWindow  ||  e instanceof n.ParametricDoor  ||  e instanceof n.ParametricOpening  &&  !e.contentType.isTypeOf(["corner window", "corner bay window"])
}
getAllValidChildrenOnFace(e) {

    const t = [];
    return Object.values(e.contents).forEach((e => {

        t.push(e)
    })),
e.openings.forEach((e => {

    t.push(e)
})),
e.parametricOpenings.forEach((e => {

    t.push(e)
})),
t.filter((e => this.isValidChild(e)))
}
getFaceLocalCoordinate(e) {

    const t = e.surfaceObj.surface.getCoord().getDx(),
    o = i.Vector3.readonlyZ().cross(t);
    return new i.Coordinate3(i.Vector3.readonlyO(), t, o)
}
}
}
