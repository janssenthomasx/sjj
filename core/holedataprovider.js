/**
 * Module: HoleDataProvider
 * Original ID: 74336
 * Exports: HoleDataProvider
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.HoleDataProvider = void 0;
const i = o(67629),
n = o(86866),
r = o(59145),
a = o(41861);
class s extends i.IDataProvider {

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

    if (HSCore.Util.Content.isWallOpening(this.entity)) {

        const t = Math.PI / 2,
        o = (new THREE.Matrix4).makeRotationX(t);
        o.setPosition(new THREE.Vector3(0, 0, this.entity.ZLength / 2)),
        e = e.map((e => new THREE.Vector3(e.x, e.y, e.z).applyMatrix4(o)))
    }
if ((this.entity instanceof HSCore.Model.Hole  ||  this.entity instanceof HSCore.Model.Door  ||  this.entity instanceof HSCore.Model.Window)  &&  HSCore.Util.Content.isWallOpening(this.entity)) {

    const t = HSCore.Util.Matrix3DHandler.getMatrix4(this.entity);
    e = e.map((e => e.clone().applyMatrix4(t)))
}
return e
}
getTopOrBottomFacePath(e) {

    if (!(e instanceof HSCore.Model.Face)) return a.Logger.console.assert(!1, `invalid face ${
        e ? e.tag : ""
    }!`),
[];
const t = e.getOuterLoopPolygon();
return t ? this._convertToWorldSpace(t) : []
}
getTopFaceGeometry(e) {

}
getBottomFaceGeometry(e) {

    return e instanceof HSCore.Model.Face ? HSCore.Util.Content.isNiche(this.entity) ? e.getOuterLoopPolygon() : void 0 : (a.Logger.console.assert(!1, `invalid face ${
        e ? e.tag : ""
    }!`), [])
}
getSideFaceGeometry(e) {

    if (!(e instanceof HSCore.Model.Face  &&  e.validateGeometry())) return void a.Logger.console.assert(!1, `invalid face ${
        e ? e.tag : ""
    }!`);
const t = e.getOuterLoopPolygon(),
o = e.getUniqueParent(),
i = o  &&  o.getHost();
if (!t) return null;
if (i instanceof HSCore.Model.Slab) return HSCore.Util.Content.isSlabHole(o)  &&  this._isSideFaceHiddenInSlab(i, t) ? [] : t;
if (!(t  &&  i instanceof HSCore.Model.Wall)) return t;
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
    a = this.entity.y,
    s = e => ({

        x: n + e.x * o,
        y: a + e.y * i
    }),
l = s(t[0]),
c = s(t[1]),
d = HSCore.Doc.getDocManager().geometryManager,
h = d.getGeometryObjectWithoutUpdate(e.id);
if (h  &&  h.isLineOnProfileOuter(l, c)) return !0;
const u = ((e, t) => {

    for (const o of t) {

        const t = o.getOuterLoopPolygon();
        if (r.isPointInPolygonFast(e, t)) return o
    }
return null
})(this.entity, Object.values(e.faces.top));
if (u) {

    const e = d.getGeometryObjectWithoutUpdate(u.id);
    if (e  &&  e.faceInfo  &&  e.faceInfo.geometry) {

        const t = e.faceInfo.geometry,
        o = [];
        if (t.forEach((e => {

            o.push(e.outer), o.xPushCollection(e.holes)
        })), !r.isLineSegmentInPolygonsOutline(l, c, o)) return !0
}
}
return !1
}
}
t.HoleDataProvider = s
}
