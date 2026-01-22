/**
 * Module: DHole_IO
 * Original ID: 83663
 * Exports: DHole, DHole_IO
 */

function (e, t, o) {

    "use strict";
    var i = this  &&  this.__decorate  ||  function (e, t, o, i) {

        var n,
        r = arguments.length,
        a = r < 3 ? t : null   == =  i ? i = Object.getOwnPropertyDescriptor(t, o) : i;
        if ("object"  ==  typeof Reflect  &&  "function"  ==  typeof Reflect.decorate) a = Reflect.decorate(e, t, o, i);
        else
        for (var s = e.length - 1; s  >=  0; s--)(n = e[s])  &&  (a = (r < 3 ? n(a) : r > 3 ? n(t, o, a) : n(t, o))  ||  a);
        return r > 3  &&  a  &&  Object.defineProperty(t, o, a),
        a
    };
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.DHole = t.DHole_IO = void 0;
const n = o(55256),
r = o(24567),
a = o(8202),
s = o(41464),
l = o(82625),
c = o(11502),
d = o(386),
h = o(82387),
u = o(97842),
g = o(39078),
p = o(55995),
f = o(97771),
m = o(32441),
y = o(48584);
class _ {

    constructor(e, t) {

        this._XSize = 0,
        this._YSize = 0,
        this._XSize = e  ||  0,
        this._YSize = t  ||  0
    }
update(e) {

    e.x  &&  (this._XSize = e.x),
    e.y  &&  (this._YSize = e.y)
}
get XSize() {

    return this._XSize
}
get YSize() {

    return this._YSize
}
}
class C extends a.ContentBase_IO {

    static instance() {

        return this._DHole_IO_instance  ||  (this._DHole_IO_instance = new C),
        this._DHole_IO_instance
    }
dump(e, t, o = !0, i = {
}) {

var n;
let r = super.dump(e, void 0, o, i);
const a = r[0];
a.profile = e.__profile;
const s = e => ((o  ||  this.mustDeepClone(e.id))  &&  (r = r.concat(e.dump(t, o, i))), e.id);
a.sideFaces = e.sideFaces.map((e => s(e))),
a.bottomFaces = e.bottomFaces.map((e => s(e))),
a.hostFace = e.hostFace ? s(e.hostFace) : void 0;
const l = e.getPocket();
a.pocket = {

    XSize: l.XSize,
    YSize: l.YSize
},
a.host = null   == =  (n = e.getHost())  ||  void 0   == =  n ? void 0 : n.id;
const c = e._bottomFaceMaterial;
return c  &&  (a.bottomFaceMaterial = c.id, !o  &&  !this.mustDeepClone(a.bottomFaceMaterial)  ||  i.dumpedEntities  &&  i.dumpedEntities.has(c.id)  ||  (r = r.concat(c.dump(t, o, i)))),
e.doorStoneMaterialEnabled  &&  (a._isDoorStoneMaterialEnabled = e.doorStoneMaterialEnabled),
e.isDefaultAlign  &&  (a._isDefaultAlign = e.isDefaultAlign),
t  &&  t(r, e),
r
}
load(e, t, o) {

    super.load(e, t, o);
    const i = e;
    i.__profile = t.profile,
    i.__sideFaces = t.sideFaces.map((e => r.Entity.loadFromDumpById(e, o))),
    i.__bottomFaces = t.bottomFaces.map((e => r.Entity.loadFromDumpById(e, o))),
    i.__hostFace = t.hostFace ? r.Entity.loadFromDumpById(t.hostFace, o) : void 0,
    i.__doorStoneMaterialEnabled = !!t._isDoorStoneMaterialEnabled,
    i.__isDefaultAlign = !!t._isDefaultAlign,
    e.getPocket().update({

        x: t.pocket.XSize,
        y: t.pocket.YSize
    });
const n = t.bottomFaceMaterial  ||  t.doorstoneMaterial;
n  &&  (i._bottomFaceMaterial = r.Entity.loadFromDumpById(n, o)),
t.host  &&  (i.__host = r.Entity.loadFromDumpById(t.host, o))
}
}
t.DHole_IO = C;
class S extends a.ContentBase {

    constructor() {

        super(...arguments),
        this.__profile = "",
        this.__pocket = new _,
        this.__sideFaces = [],
        this.__bottomFaces = [],
        this.__doorStoneMaterialEnabled = !1,
        this.__isDefaultAlign = !1,
        this._materialSignalHook = new p.SignalHook(this)
    }
getIO() {

    return C.instance()
}
updateHole(e) {

    var t;
    this.profile = null  ! ==   (t = e.profile)  &&  void 0  ! ==   t ? t : "",
    e.position  &&  (this.x = e.position.x, this.y = e.position.y, this.z = e.position.z, this.dirtyPosition()),
    e.size  &&  (this.XLength = e.size.x, this.YLength = e.size.y, this.ZLength = e.size.z, this.dirtyGeometry()),
    e.rotation  &&  (this.XRotation = e.rotation.x, this.YRotation = e.rotation.y, this.ZRotation = e.rotation.z, this.dirtyPosition()),
    e.pocket  &&  (this.pocket = new _(e.pocket.x, e.pocket.y), this.dirtyPosition())
}
setPocket(e) {

    this.pocket = new _(null  ==  e ? void 0 : e.x, null  ==  e ? void 0 : e.y)
}
dirtyGeometry() {

    this._createOrUpdateSideFaces(),
    super.dirtyGeometry(),
    this.__host  &&  this.__host.dirtyGeometry(),
    this._updateHostFace()
}
_createOrUpdateSideFaces() {

    const e = this.__YLength / 2,
    t = [],
    o = [],
    i = this.profile;
    i  &&  HSCore.Util.ProfileParser.parse(i).forEach((i => {

        t.push(d.Vertex.create(i.x, -e, i.y)), o.push(d.Vertex.create(i.x, e, i.y))
    }));
const n = Object.values(this.children).filter((e => e instanceof l.Face));
for (let e = 0; e < t.length; e++) {

    const i = n[e];
    if (i) i.updateOuterLoopByPoints([t[e], t[(e + 1) % t.length], o[(e + 1) % t.length], o[e]]);
    else {

        const i = c.Loop.createFromPoints([t[e], t[(e + 1) % t.length], o[(e + 1) % t.length], o[e]]),
        n = l.Face.create([], i, h.Manager.instance().getDefaultMaterialData("DEFAULT_WALL_MATERIAL"));
        this.addChild(n)
    }
}
for (let e = t.length; e < n.length; e++) this.removeChild(n[e]);
this._sortFaces()
}
_sortFaces() {

    const e = Object.values(this.children).filter((e => e instanceof l.Face));
    this.__sideFaces = [],
    this.__bottomFaces = this._getBottomFaces(),
    this.__sideFaces = e.filter((e => !this.__bottomFaces.includes(e)))
}
_getBottomFaces() {

    const e = Object.values(this.children).filter((e => e instanceof l.Face)),
    t = [];
    return e.forEach((e => {

        const o = e.getOuterLoopPolygon();
        if (!o) return;
        const i = o.map((function (e) {

            return new THREE.Vector3(e.x, e.y, e.z)
        }));
    let n = GeLib.PolygonUtils.getPolygonNormal(i);
    if (n) {

        n = n.normalize();
        const o = new THREE.Vector3(0, 0, 1),
        i = n.dot(o);
        HSCore.Util.Math.nearlyEquals(i, 1)  &&  t.push(e)
    }
})),
t
}
setBottomFaceMaterial(e) {

    this.bottomFaceMaterial = e
}
_setBottomFaceMaterial(e) {

    const t = this.getBottomFace();
    t  &&  (e  &&  !g.MaterialUtil.isMixPaintMaterial(e)  &&  t  &&  e.createUniquePolygon(m.BackgroundPathUtil.getCurvePath(t), t), this._bottomFaceMaterial = e, t.material = e)
}
updateFaceMixPaint(e = !1) {

    const t = e ? this.getDoorStoneFace() : void 0;
    this.__sideFaces.forEach((e => {

        t  &&  t.id   == =  e.id  ||  this._updateFaceMixpaint(e)
    }))
}
_updateFaceMixpaint(e) {

    g.MaterialUtil.isMixPaintMaterial(e.material)  &&  f.PaintsUtil.updateFaceMixpaint(e)
}
assignTo(e) {

    if (this.__host   == =  e) return;
    const t = this.__host;
    t instanceof s.Wall  &&  (t.removeOpening(this), t.dirtyGeometry()),
    e instanceof s.Wall ? (e.addOpening(this), e.dirtyGeometry(), this.__host = e) : this.__host = void 0
}
canAddPocket() {

    return !1
}
getHost() {

    return this.__host
}
get rotation() {

    return this.__host ? this.__host.rotation : this.__ZRotation
}
dirtyPosition(e) {

    super.dirtyPosition(e),
    this.__host  &&  this.__host.dirtyGeometry()
}
getPocket() {

    return this.__pocket
}
getFaceType(e) {

    return e   == =  this.bottomFaces[0] ? s.WallFaceType.bottom : s.WallFaceType.left
}
getHostFace(e) {

    return this._getHostFace(e)
}
toggleDoorStoneAlignSide() {

    this.isDefaultAlign = !this.isDefaultAlign
}
getDoorStoneAlignSideStatus() {

    return this.isDefaultAlign
}
_onDefaultAlignChanged(e, t) {

    this._updateHostFace()
}
_getHostFace(e) {

    var t;
    const o = new n.Vector2(0, -1);
    o.vecRotate(-THREE.Math.degToRad((null   == =  (t = this.getUniqueParent())  ||  void 0   == =  t ? void 0 : t.ZRotation)  ||  0));
    const i = e.getFaces(HSCore.Model.WallFaceType.left),
    r = e.getFaces(HSCore.Model.WallFaceType.right);
    return [...Object.values(i),
        ...Object.values(r)].find((e => {

        const t = e.getOuterLoopPolygon();
        if (t) {

            const e = t.map((function (e) {

                return new THREE.Vector3(e.x, e.y, e.z)
            })),
        i = GeLib.PolygonUtils.getPolygonNormal(e);
        return HSCore.Util.Math.Vec2.equals(i, o)
    }
return !1
}))
}
_updateHostFace() {

    const e = this.getHost();
    if (!(e  &&  e instanceof s.Wall)) return void (this.hostFace = void 0);
    const t = this._getHostFace(e);
    if (t   == =  this.hostFace) return void this.refreshFloorGeometry();
    const o = () => {

        this._applyMaterial(!HSCore.Util.Math.isZero(this.z), !this.getPocket())
    },
i = () => {

    const e = "material";
    if (this._materialSignalHook.unlistenGroup(e), t) {

        const n = t.material;
        this._materialSignalHook.listen(t.signalDirty, (e => {

            if (e  &&  e.data  &&  e.data.type   == =  HSCore.Model.EntityEventType.Material) {

                if (n   == =  t.material) return;
                i(), o()
            }
    }), e)
}
t  &&  t.material  &&  t.material.signalDirtyForUpdate  &&  this._materialSignalHook.listen(t.material.signalDirtyForUpdate, o, e)
};
i(),
this.refreshFloorGeometry(),
this.hostFace = t,
this.refreshFloorGeometry(),
HSCore.Doc.getDocManager().activeDocument.loading  ||  this._applyMaterial(!HSCore.Util.Math.isZero(this.z), !0)
}
_applyMaterial(e = !0, t = !0) {

    const o = this.hostFace;
    if (!o) return;
    const i = this.getBottomFace(),
    n = this.getSideFaces();
    for (const r of n) {

        let n = !1;
        if (r   == =  i) {

            if (!e) continue;
            if (this.doorStoneMaterialEnabled) {

                const e = this.bottomFaceMaterial;
                e  &&  (this.bottomFaceMaterial = e)
            } else !HSCore.Util.Math.isZero(this.z)  &&  t  &&  (n = !0)
    } else t  &&  (n = !0);
n  &&  g.MaterialUtil.alignHoleFaceToHostFace(this, o, r)
}
}
onFieldChanged(e, t, o) {

    "z"   == =  e  &&  (t   == =  o  ||  HSCore.Util.Math.isZero(o)  ||  (this.doorStoneMaterialEnabled = !1), t  ! ==   o  &&  (HSCore.Util.Math.isZero(t)  ||  HSCore.Util.Math.isZero(o))  &&  this._applyMaterial(!0, !1)),
    super.onFieldChanged(e, t, o)
}
forEachMaterial(e, t) {

    e  &&  (this.bottomFaceMaterial  &&  e.call(t, this.bottomFaceMaterial), this.__sideFaces.forEach((o => {

        o.material  &&  e.call(t, o.material)
    })))
}
getDoorStoneFace() {

    const e = this.getBottomFace();
    return this.doorStoneMaterialEnabled  &&  HSCore.Util.Math.isZero(this.z) ? e : void 0
}
getBottomFace() {

    if (this.__bottomFaces.length > 0) return this.__bottomFaces[0];
    let e,
    t = NaN;
    return this.sideFaces.forEach((o => {

        const i = o.getOuterLoopPolygon();
        if (!i) return;
        const n = i.map((function (e) {

            return new THREE.Vector3(e.x, e.y, e.z)
        }));
    let r = GeLib.PolygonUtils.getPolygonNormal(n);
    if (!r) return;
    r = r.normalize();
    const a = new THREE.Vector3(0, 0, 1),
    s = r.dot(a);
    return HSCore.Util.Math.nearlyEquals(s, 1) ? e ? void (n[0].z < t  &&  (e = o)) : (e = o, void (t = n[0].z)) : void 0
})),
e  &&  this.__bottomFaces.push(e),
e
}
getSideFaces() {

    return this.__sideFaces.slice()
}
refreshFloorGeometry() {

    if (this.hostFace) {

        const e = HSCore.Util.Wall.getFloorWallFaceIn(this.hostFace);
        e  &&  e.dirtyGeometry()
    }
}
getZeroHeightBottomFace() {

    const e = this.getBottomFace();
    return !this.doorStoneMaterialEnabled  &&  HSCore.Util.Math.isZero(this.z) ? e : void 0
}
isDoorStoneMaterialEnabled() {

    return this.doorStoneMaterialEnabled
}
setDoorStoneMaterialStatus(e) {

    this.doorStoneMaterialEnabled = e
}
getBottomFaceMaterial() {

    return this.bottomFaceMaterial
}
_onDoorStoneMaterialStatusChanged() {

    this._applyMaterial(!0, !1),
    this._updateHostFace()
}
canTransactField() {

    return !1
}
getProxyObject() {

    const e = this.getProxyId();
    if (e) return y.EntityProxyFactory.getProxyObject(e)
}
}
i([(0, u.EntityField)({

        get() {

            if (this.__profile) return this.__profile;
            const e = (this.__XLength / 2).toFixed(4),
            t = this.__ZLength.toFixed(4);
            return `M${
                e
            }, 0 L${
            e
        }, ${
        t
    } L-${
    e
}, ${
t
} L-${
e
}, 0 L${
e
}, 0`
}
})], S.prototype, "profile", void 0),
i([(0, u.EntityField)()], S.prototype, "host", void 0),
i([(0, u.EntityField)()], S.prototype, "pocket", void 0),
i([(0, u.EntityField)()], S.prototype, "sideFaces", void 0),
i([(0, u.EntityField)()], S.prototype, "bottomFaces", void 0),
i([(0, u.EntityField)()], S.prototype, "hostFace", void 0),
i([(0, u.EntityField)({

        postSet() {

            this._onDoorStoneMaterialStatusChanged();
            const e = this.getBottomFace();
            e  &&  e.dirtyGeometry()
        }
})], S.prototype, "doorStoneMaterialEnabled", void 0),
i([(0, u.EntityField)({

        postSet(e, t) {

            this._onDefaultAlignChanged(e, t)
        }
})], S.prototype, "isDefaultAlign", void 0),
i([(0, u.EntityField)({

        prefix: "_",
        equals: e => !1,
        partialSet(e) {

            this._setBottomFaceMaterial(e)
        }
})], S.prototype, "bottomFaceMaterial", void 0),
t.DHole = S,
r.Entity.registerClass(HSConstants.ModelClass.DHole, S)
}
