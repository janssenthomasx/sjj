/**
 * Module: WallFaceAssembly
 * Original ID: 57278
 * Exports: WallFaceAssembly
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WallFaceAssembly = void 0;
const i = o(55256),
n = o(46973),
r = o(85436),
a = o(49234),
s = o(45312),
l = o(56405),
c = o(71153),
d = o(24567),
h = o(78451);
class u extends c.SpaceAssembly {

    static create(e) {

        const t = new u;
        return e  &&  t.initByMeta(e),
        t
    }
get wallFace() {

    return 0   == =  this.backgroundWalls.length ? void 0 : this.backgroundWalls[0].host
}
get backgroundWalls() {

    return this._associatedContents.filter((e => e instanceof n.NCPBackgroundWallBase))
}
get doors() {

    return this._associatedContents.filter((e => e instanceof r.Door  ||  e instanceof l.ParametricDoor))
}
get windows() {

    return this._associatedContents.filter((e => e instanceof s.Window  ||  e instanceof a.ParametricWindow))
}
_refreshSizeAndPosition() {

    if (0   == =  this.associatedContents.length  ||  !this.wallFace) return;
    let e = 1 / 0,
    t = 1 / 0,
    o = -1 / 0,
    n = -1 / 0,
    r = 1 / 0,
    a = -1 / 0;
    const s = (new h.WallFaceAssemblyDecorator).getFaceLocalCoordinate(this.wallFace).getWorldToLocalMatrix();
    this.associatedContents.forEach((l => {

        const c = l.z;
        l.bound  &&  l.outline.forEach((r => {

            const a = new i.Vector3(r.x, r.y, c).transformed(s);
            o < a.x  &&  (o = a.x), a.x < e  &&  (e = a.x), n < a.y  &&  (n = a.y), a.y < t  &&  (t = a.y)
        }));
    const d = c + l.ZSize;
    a < d  &&  (a = d), c < r  &&  (r = c)
})),
this._size = {

    x: o - e,
    y: n - t,
    z: a - r
};
const l = new i.Vector3((o + e) / 2, (n + t) / 2, 0).transform(s.inversed());
this._position = {

    x: l.x,
    y: l.y,
    z: r
}
}
}
t.WallFaceAssembly = u,
d.Entity.registerClass(HSConstants.ModelClass.WallFaceAssembly, u)
}
