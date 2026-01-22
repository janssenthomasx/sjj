/**
 * Module: HoleDataProvider
 * Original ID: 96102
 * Exports: HoleDataProvider
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HoleDataProvider = void 0;
const i = o(76563),
n = o(85689),
r = o(59145),
a = o(43874),
s = o(21770),
l = o(44029),
c = o(18059),
d = o(17808),
h = o(46385),
u = o(41881),
g = o(93413),
p = o(41861);
class f extends i.IDataProvider {

    constructor(e) {

        super(),
        this.entity = e
    }
getFacePath(e) {

    let t;
    switch (this.entity.getFaceType(e)) {

        case n.OpeningFaceType.top:
        t = this.getTopFaceGeometry(e);
        break;
        case n.OpeningFaceType.bottom:
        t = this.getBottomFaceGeometry(e);
        break;
        case n.OpeningFaceType.side:
        t = this.getSideFaceGeometry(e)
    }
return t ? this._convertToWorldSpace(t) : []
}
_convertToWorldSpace(e) {

    if (s.ContentUtil.isWallOpening(this.entity)) {

        const t = Math.PI / 2,
        o = (new THREE.Matrix4).makeRotationX(t);
        o.setPosition(new THREE.Vector3(0, 0, this.entity.ZLength / 2)),
        e = e.map((e => new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(o)))
    } else e = e.map((e => new THREE.Vector3(e.x, e.y, e.z)));
if (this.entity instanceof c.Hole  ||  this.entity instanceof u.Door  ||  this.entity instanceof g.Window) {

    const t = HSCore.Util.Matrix3DHandler.getMatrix4(this.entity);
    e = e.map((e => e.clone().applyMatrix4(t)))
}
return e
}
getTopOrBottomFacePath(e) {

    if (!(e instanceof d.Face)) return p.Logger.console.assert(!1, `invalid face ${
        e ? e.tag : ""
    }!`),
[];
const t = e.getOuterLoopPolygon();
return t ? this._convertToWorldSpace(t) : []
}
getTopFaceGeometry(e) {

}
getBottomFaceGeometry(e) {

    return e instanceof d.Face ? s.ContentUtil.isNiche(this.entity) ? e.getOuterLoopPolygon() : void 0 : (p.Logger.console.assert(!1, `invalid face ${
        e ? e.tag : ""
    }!`), [])
}
getSideFaceGeometry(e) {

    if (!(e instanceof d.Face  &&  e.validateGeometry())) return void p.Logger.console.assert(!1, `invalid face ${
        e ? e.tag : ""
    }!`);
const t = e.getOuterLoopPolygon(),
o = e.getUniqueParent(),
i = o  &&  o.getHost();
if (!t) return null;
if (i instanceof h.Slab) return s.ContentUtil.isSlabHole(o)  &&  this._isSideFaceHiddenInSlab(i, t) ? [] : t;
if (!(t  &&  i instanceof l.Wall)) return t;
if (2   == =  o.swing  ||  3   == =  o.swing) {

    for (const e of t) e.x  *=  -1;
    t.reverse()
}
return t
}
_isSideFaceHiddenInSlab(e, t) {

    const o = this.entity.XScale,
    i = this.entity.YScale,
    n = this.entity.x,
    s = this.entity.y,
    l = e => ({

        x: n + e.x * o,
        y: s + e.y * i
    }),
c = l(t[0]),
d = l(t[1]),
h = a.DocManager.instance().slabProviderMap.get(e.id);
if (h  &&  h.isLineOnProfileOuter(c, d)) return !0;
const u = ((e, t) => {

    for (const o of t) {

        const t = o.getOuterLoopPolygon();
        if (r.isPointInPolygonFast(e, t)) return o
    }
return null
})(this.entity, Object.values(e.faces.top));
if (u) {

    const e = this.getFacePath(u);
    if (e) {

        const t = [e];
        if (!r.isLineSegmentInPolygonsOutline(c, d, t)) return !0
    }
}
return !1
}
}
t.HoleDataProvider = f
}
