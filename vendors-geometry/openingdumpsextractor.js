/**
 * Module: OpeningDumpsExtractor
 * Original ID: 169522
 * Exports: OpeningDumpsExtractor
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpeningDumpsExtractor = void 0,
t.getOpeningBoundPts = c,
t.getOpeningBoundBackLine = l,
t.getOpeningBoundMainLines = d,
t.getStructureFaces = u,
t.getCeilingByFloor = function(e) {

    let t = e.roomInfo ? .ceilings ? .[0];
    const n = e.roomInfo ? .spaceInfos;
    if (n) {

        const o = n.find((t => t.floors.includes(e)));
        o ? .ceilings ? .length > 0  &&  (t = o.ceilings[0])
    }
return t
},
t.openingInFloorOnly = h,
t.isOpeningUniqueFloor = f,
t.getOpeningLinkFace = g;
const o = n(722495),
r = n(635589),
a = n(815362),
i = n(223720),
s = n(223644);

function c(e) {

    const t = {

        x: 0,
        y: 0
    },
n = r.HSCore.Util.Math.Vec2.fromCoordinate(e),
o = r.HSCore.Util.Math.rotatePointCW(t, {

    x: -e.XSize / 2,
    y: e.YSize / 2
}, e.rotation).add(e),
i = r.HSCore.Util.Math.rotatePointCW(t, {

    x: e.XSize / 2,
    y: e.YSize / 2
}, e.rotation).add(e),
s = new a.Vector2(2 * n.x - o.x, 2 * n.y - o.y);
return {

    topLeft: o,
    topRight: i,
    bottomLeft: new a.Vector2(2 * n.x - i.x, 2 * n.y - i.y),
    bottomRight: s
}
}

function l(e) {

    const {

        topLeft: t,
        topRight: n,
        bottomLeft: o,
        bottomRight: i
    } = c(e);
return e instanceof r.HSCore.Model.Hole ? new a.Line2d(new a.Vector2(n), new a.Vector2(t)) : 0   == =  e.swing  ||  3   == =  e.swing ? new a.Line2d(new a.Vector2(o), new a.Vector2(i)) : new a.Line2d(new a.Vector2(n), new a.Vector2(t))
}

function d(e) {

    const {

        topLeft: t,
        topRight: n,
        bottomLeft: o,
        bottomRight: r
    } = c(e);
return [new a.Line2d(new a.Vector2(t), new a.Vector2(n)),
    new a.Line2d(new a.Vector2(o), new a.Vector2(r))]
}

function u(e) {

    let t = e.structureFaces;
    const n = e.roomInfo ? .spaceInfos;
    if (n) {

        const o = n.find((t => t.floors.includes(e)));
        o.structureFaces  &&  (t = o.structureFaces)
    }
return t.filter((e => !!e.faceInfo ? .curve))
}

function h(e, t) {

    const n = e.getConnectFloors();
    return 1   == =  n.length  &&  n[0]   == =  t
}

function f(e, t, n) {

    if (h(e, t)) return !0;
    if (e instanceof r.HSCore.Model.ParametricOpening) {

        if (e ? .pathSegments) {

            const t = a.Vector2.X().vecRotated(-a.MathUtil.degreeToRadius(e.rotation)),
            o = r.HSCore.Util.Roof.mergeCurves(e.pathSegments.map((e => e.clone()))).filter((e => e.isLine2d()  &&  e.getDirection().equals(t)));
            return n.some((e => o.some((t => a.MathAlg.CalculateOverlap.curve2ds(e.faceInfo.curve, t).some((e => !!e.isSameDirection))))))
        }
} else {

if (e instanceof r.HSCore.Model.Window  ||  e instanceof r.HSCore.Model.Hole) {

    const t = l(e);
    return n.some((e => a.MathAlg.CalculateOverlap.curve2ds(e.faceInfo.curve, t).some((e => !!e.isSameDirection))))
}
if (e instanceof r.HSCore.Model.Door) {

    const o = s.RoomTypeUtil.bathrooms;
    if (o.includes(t.roomType)) {

        return d(e).some((e => t.worldRawPath2d.outer.some((t => a.MathAlg.CalculateOverlap.curve2ds(t, e).length > 0))))
    }
if (e.host instanceof r.HSCore.Model.Wall) {

    const t = [];
    if (e.host.roomInfos.forEach((e => {

        e.floors.forEach((e => {

            o.includes(e.roomType)  &&  !t.includes(e)  &&  t.push(e)
        }))
})), t.length > 0) {

if (d(e).some((e => t.some((t => t.worldRawPath2d.outer.some((t => a.MathAlg.CalculateOverlap.curve2ds(t, e).length > 0))))))) return !1
}
}
const i = l(e);
return n.some((e => a.MathAlg.CalculateOverlap.curve2ds(e.faceInfo.curve, i).some((e => !!e.isSameDirection))))
}
}
return !1
}

function g(e, t, n) {

    if (f(e, t, n)) return e.linkFaces.find((e => n.includes(e)))
}
class p extends o.Extractor {

    constructor(e, t = "centroid") {

        super(e, t),
        this.structureFaces = u(e)
    }
_createOpeningDumpInfo(e) {

    const t = {

        materialsData: new Map,
        productsMap: new Map
    },
n = e.dump(void 0, !0, t),
o = [];
t.materialsData ? .forEach(((e, t) => {

    o.push({

        key: t,
        value: e
    })
}));
const r = [],
a = [],
s = [];
return t.productsMap ? .forEach(((e, t) => {

    r.push(t), 36   == =  t.length ? a.push(t) : e instanceof i.Meta  &&  s.push(e.toJSON())
})),
{

    dump: n,
    materialsData: o,
    products: r,
    productIds: a,
    generatedProducts: s,
    XSize: e.XSize,
    YSize: e.YSize,
    ZSize: e.ZSize,
    archHeight: e.archHeight
}
}
_extractOpening(e, t, n) {

    if (f(n, this.floor, this.structureFaces)) {

        const o = e[t],
        r = n.contentType.getTypeString(),
        a = o[r];
        return a ? a.push(n) : o[r] = [n],
        !0
    }
return !1
}
extract() {

    const e = {

        door: {
        },
    hole: {
    },
window: {
},
parametricOpening: {
}
},
t = this.extractEntityInfos();
return Object.entries(t).forEach((t => {

    const n = t[0],
    o = t[1];
    Object.entries(o).forEach((t => {

        const o = t[0],
        r = t[1];
        e[n][o] = r.map((e => this._createOpeningDumpInfo(e)))
    }))
})),
e
}
extractEntityInfos(e = "all") {

    const t = {

        door: {
        },
    hole: {
    },
window: {
},
parametricOpening: {
}
},
n = [];
return this.structureFaces.forEach((o => {

    o.openings.forEach((o => {

        n.includes(o.id)  ||  (o instanceof r.HSCore.Model.Door  &&  ("all"   == =  e  ||  "doorOnly"   == =  e) ? this._extractOpening(t, "door", o)  &&  n.push(o.id) : o instanceof r.HSCore.Model.Window  &&  ("all"   == =  e  ||  "exculdeDoor"   == =  e) ? this._extractOpening(t, "window", o)  &&  n.push(o.id) : o instanceof r.HSCore.Model.Hole  &&  ("all"   == =  e  ||  "exculdeDoor"   == =  e)  &&  this._extractOpening(t, "hole", o)  &&  n.push(o.id))
    })), o.parametricOpenings.forEach((o => {

    n.includes(o.id)  ||  o instanceof r.HSCore.Model.ParametricOpening  &&  ("all"   == =  e  ||  "exculdeDoor"   == =  e)  &&  this._extractOpening(t, "parametricOpening", o)  &&  n.push(o.id)
}))
})),
t
}
getAllOpenings() {

    const e = [];
    return this.structureFaces.forEach((t => {

        t.openings.forEach((t => {

            if ((t instanceof r.HSCore.Model.Door  ||  t instanceof r.HSCore.Model.Window  ||  t instanceof r.HSCore.Model.Hole)  &&  !e.some((e => e.opening   == =  t))) {

                const n = g(t, this.floor, this.structureFaces) ? .material;
                e.push({

                    opening: t,
                    material: n
                })
        }
})), t.parametricOpenings.forEach((t => {

if (t instanceof r.HSCore.Model.ParametricOpening  &&  !e.some((e => e.opening   == =  t))) {

    const n = g(t, this.floor, this.structureFaces) ? .material;
    e.push({

        opening: t,
        material: n
    })
}
}))
})),
e
}
}
t.OpeningDumpsExtractor = p
}
