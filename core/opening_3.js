/**
 * Module: Opening
 * Original ID: 85689
 * Exports: Opening_IO, OpeningFaceType, Opening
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
t.Opening_IO = t.OpeningFaceType = t.Opening = void 0;
const n = o(72132),
r = o(99338),
a = o(46385),
s = o(44029),
l = o(17808),
c = o(40747),
d = o(82387),
h = o(21770),
u = o(55995),
g = o(59145),
p = o(39078),
f = o(97842),
m = o(11440),
y = o(56161),
_ = o(32441),
C = o(41861);
var S;
! function (e) {

    e.top = "top",
    e.bottom = "bottom",
    e.side = "side"
}(S  ||  (S = {
})),
t.OpeningFaceType = S,
Object.freeze(S);
class P extends n.Content_IO {

    load(e, t, o) {

        const i = e,
        c = Object.keys(t.faces);
        for (const e of c) {

            const n = t.faces[e],
            a = {
            };
        n.forEach((e => {

            const t = r.Entity.loadFromDumpById(e, o);
            assert(t  &&  t instanceof l.Face, `loading ${
                i.tag
            }: ${
            t ? t.tag : "Entity " + e
        } is not a face.`, "HSCore.Verify.Error"), t  &&  t instanceof l.Face  &&  (a[t.id] = t)
})),
i._faces[e] = a
}
super.load(i, t, o);
const d = n.Content.getAnimationByType(t.animations, m.AnimationType.rotation);
if (d ? (i.__isOpened = !0, i.__angle = d.angle, i.__anchor = d.anchor, i.__anchorAxis = d.axis) : (i.__isOpened = !1, i.__angle = 0, i.__anchor = [0, 0, 0], i.__anchorAxis = [0, 0, 1]), i.subCategory = t.subCategory  ||  i.subCategory, i.__profile = t.profile  ||  i.profile, i.__profile  ||  (i.__profile = i._buildDefaultRectangleProfile()), void 0  ! ==   t.swing  &&  (i.__swing = t.swing), i.__doorStoneMaterialEnabled = !!t._isDoorStoneMaterialEnabled, i._isDefaultAlign = !!t._isDefaultAlign, i.__thickness = t.thickness  ||  i.__thickness, t.host) {

    const e = r.Entity.loadFromDumpById(t.host, o);
    h.ContentUtil.isNiche(i)  ||  (e instanceof s.Wall ? i.__thickness = e.width : e instanceof a.Slab  &&  (i.__thickness = e.thickness))
}
i.__indent = t.indent,
i.__archHeight = t.archHeight,
i._needUpdateFaces = !0
}
}
t.Opening_IO = P;
class E {

    constructor(e) {

        this.points = e
    }
toPolygon(e = !0) {

    const t = this.points.map((e => Object.assign({
    }, e)));
return t.length ? (e  &&  t.push(Object.assign({
}, this.points[0])), t) : []
}
}
class M extends n.Content {

    getIndentVector() {

        return new THREE.Vector2
    }
getIndentDirection() {

    let e = new g.Vec2(1, 0);
    const t = this.getHost();
    return t instanceof s.Wall  &&  t.direction  &&  (e = t.direction.clone().invert().rotateAround(new THREE.Vector2, Math.PI / 2)),
    1  ! ==   this.swing  &&  2  ! ==   this.swing  ||  e.invert(),
    e
}
constructor(e = "") {

    super(e),
    this.__profile = "",
    this.__swing = 0,
    this.__isOpened = !1,
    this.__angle = 0,
    this.__anchor = [0,
        0,
        0],
    this.__anchorAxis = [0,
        0,
        0],
    this.__thickness = .1,
    this.__archHeight = 0,
    this.__doorStoneMaterialEnabled = !1,
    this.__isDefaultAlign = !1,
    this._faces = {
    },
this.__indent = 0,
this.signalPocketAdded = new u.Signal(this),
this.signalPocketRemoved = new u.Signal(this),
this.signalHostChanged = new u.Signal(this),
this._materialSignalHook = new u.SignalHook(this),
this._initFaceSets()
}
get YSize() {

    return h.ContentUtil.isWallOpening(this) ? this.thickness : this.YLength * this.YScale
}
get ZSize() {

    return h.ContentUtil.isSlabOpening(this) ? this.thickness : this.ZLength * this.ZScale
}
get baseProfile() {

    if (!this._baseProfile) {

        const e = h.ContentUtil.getOpeningCenterProfile(this);
        e  &&  (THREE.ShapeUtils.isClockWise(e)  &&  e.reverse(), this._baseProfile = new E(e.map((e => ({

            x: e.x,
            y: e.y,
            z: 0
        })))))
}
return this._baseProfile
}
get faces() {

    return this._faces
}
canOpen() {

    return !0
}
migrateContentMetaData(e) {

    const t = {

        XSize: this.XSize,
        YSize: this.YSize,
        ZSize: this.ZSize
    };
this.updateContentMetaData(e),
this.resize(t.XSize, t.YSize, t.ZSize),
this.updateProfile(e)
}
updateProfile(e) {

}
supportPM() {

    return this.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_AdjustableArch)
}
initByMeta(e, t = void 0, o = !1, i = !1) {

    if (super.initByMeta(e, t, o, i), this.subCategory = e.subCategory, this.__profile = e.profile, !o) {

        if (this.supportPM()) return void this.updateByPM();
        !this.__profile  &&  (this.__profile = this._buildDefaultRectangleProfile())
    }
}
updateByPM(e, t, o) {

    (0, y.getArchHoleProfile)({

        width: e  ||  this.XLength,
        height: (t  ||  this.ZLength) - (void 0  ! ==   o ? o : this.archHeight),
        archHeight: void 0  ! ==   o ? o : this.archHeight
    })
}
getMetadataFilterKeys() {

    const e = super.getMetadataFilterKeys();
    return ["subCategory",
        "profile"].forEach((t => {

        e.add(t)
    })),
e
}
_initFaceSets() {

    this._faces[S.top] = {
    },
this._faces[S.side] = {
},
this._faces[S.bottom] = {
}
}
verify() {

    return !Object.values(this._faces).some((e => Object.values(e).some((e => e instanceof l.Face ? !this.hasChild(e)  ||  !e.hasParent(this) : (log.error(`${
        this.tag
    }: ${
    e ? e.tag : "entity"
} is not a face.`, "Verify.Error", !0), !0)))))  &&  super.verify()
}
destroy() {

    this._disposed  ||  (this._initFaceSets(), this.signalPocketAdded.dispose(), this.signalPocketAdded = void 0, this.signalPocketRemoved.dispose(), this.signalPocketRemoved = void 0, this.signalHostChanged.dispose(), this.signalHostChanged = void 0, this._materialSignalHook.dispose(), this._materialSignalHook = void 0, super.destroy())
}
resize(e, t, o, i) {

    if (this.supportPM()) return this.thickness = t,
    void this.updateByPM(e, o, i);
    this.XScale = e / this.XLength,
    h.ContentUtil.isWallOpening(this) ? (this.thickness = t, this.ZScale = o / this.ZLength) : (this.YScale = t / this.YLength, this.thickness = o)
}
_getAngle() {

    this._validateOpenStatus();
    let e = Math.abs(this.__angle);
    switch (this.swing) {

        case 1:
        case 3:
        e = -e
    }
return e
}
_validateOpenStatus() {

    return !!(this.canOpen()  ||  !this.__isOpened  &&  HSCore.Util.Math.isZero(this.__angle))  ||  (C.Logger.console.assert(!1, `${
        this.tag
    } is not able to be opened!`), this.__isOpened = !1, this.__angle = 0, !1)
}
addFace(e, t) {

    if (!(t instanceof l.Face)) return;
    const o = Object.assign({
    }, this._getFaces(e));
o[t.id] = t,
this._setFacesObj(e, o)
}
getFaces(e) {

    const t = this._faces[e];
    if (t) return Object.values(t);
    C.Logger.console.assert(t, "Unknown face type in getFaces method.")
}
_getFaces(e) {

    const t = this._faces[e];
    return C.Logger.console.assert(Boolean(t), "Unknown face type in getFaces method."),
    t  ||  {
    }
}
getFaceType(e) {

    const t = Object.keys(this._faces);
    for (const o of t) {

        const t = this._faces[o];
        for (const i of Object.values(t))
        if (e   == =  i) return o
    }
}
setFaces(e, t) {

    const o = {
    };
t.forEach((e => {

    o[e.id] = e
})),
this._setFacesObj(e, o)
}
_setFacesObj(e, t) {

    switch (e) {

        case S.top:
        this.topFaces = t;
        break;
        case S.bottom:
        this.bottomFaces = t;
        break;
        case S.side:
        this.sideFaces = t
    }
}
_setFaces(e, t) {

    const o = this._getFaces(e),
    i = Object.values(o),
    n = Object.values(t),
    r = i.filter((e => !n.includes(e))),
    a = n.filter((e => !i.includes(e)));
    r.forEach((e => {

        delete o[e.id], this.removeChild(e)
    })),
a.forEach((e => {

    o[e.id] = e, this.addChild(e)
}))
}
_getBottomFaceDefaultMaterial() {

    return this._bottomFaceDefaultMaterial  ||  (this._bottomFaceDefaultMaterial = c.Material.create(d.Manager.instance().getDefaultMaterialData("DEFAULT_WALL_INNER_MATERIAL"))),
    this._bottomFaceDefaultMaterial
}
getThickness() {

    return this.thickness
}
setThickness(e) {

    this.thickness = e
}
_setThickness(e) {

    this.__thickness = e,
    this.faces.top  &&  Object.values(this.faces.top).forEach((t => t.forEachVertex((t => {

        t.z = e / 2
    })))),
this.faces.bottom  &&  Object.values(this.faces.bottom).forEach((t => t.forEachVertex((t => {

    t.z = -e / 2
}))))
}
dirtyFaces() {

    this.forEachFace((e => {

        e.dirty()
    }))
}
forEachFace(e, t) {

    if (!e) return;
    const o = [];
    this.faces.side  &&  Object.values(this.faces.side).forEach((e => o.push(e))),
    h.ContentUtil.isNiche(this)  &&  this.faces.bottom  &&  Object.values(this.faces.bottom).forEach((e => o.push(e))),
    o.forEach((o => e.call(t, o)))
}
getDoorStoneFace() {

    const e = this.getBottomFace();
    return this.doorStoneMaterialEnabled  &&  HSCore.Util.Math.isZero(this.z) ? e : void 0
}
getBottomFace() {

    if (h.ContentUtil.isSlabHole(this)  ||  h.ContentUtil.isSlabNiche(this)) return;
    if (this._bottomFace) return this._bottomFace;
    const e = this.baseProfile  &&  this.baseProfile.toPolygon();
    if (!e) return;
    const t = new HSCore.Util.Bound;
    for (const o of e) t.appendPoint(o);
    const o = this._faces.side,
    i = Object.keys(o);
    for (const e of i) {

        const i = o[e],
        n = i.getOuterLoopPolygon();
        if (!n) continue;
        const r = n.map((function (e) {

            return new THREE.Vector3(e.x, e.y, e.z)
        }));
    let a = GeLib.PolygonUtils.getPolygonNormal(r);
    if (a) {

        a = a.normalize();
        const e = new THREE.Vector3(0, 1, 0),
        o = a.dot(e);
        if (HSCore.Util.Math.nearlyEquals(o, 1)  &&  HSCore.Util.Math.nearlyEquals(r[0].y, t.bottom, 1e-4)) return this._bottomFace = i,
        this._bottomFace
    }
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
get _isDoorStoneMaterialEnabled() {

    return C.Logger.console.warn("deprecated, use property doorStoneMaterialEnabled instead."),
    this.doorStoneMaterialEnabled
}
set _isDoorStoneMaterialEnabled(e) {

    C.Logger.console.warn("deprecated, use property doorStoneMaterialEnabled instead."),
    this.doorStoneMaterialEnabled = e
}
toggleDoorStoneAlignSide() {

    this.isDefaultAlign = !this.isDefaultAlign
}
getDoorStoneAlignSideStatus() {

    return this.isDefaultAlign
}
getBottomFaceMaterial() {

    return this.bottomFaceMaterial
}
setBottomFaceMaterial(e) {

    this.bottomFaceMaterial = e
}
_setBottomFaceMaterial(e) {

    const t = this.getBottomFace();
    e  &&  !p.MaterialUtil.isMixPaintMaterial(e)  &&  t  &&  e.createUniquePolygon(_.BackgroundPathUtil.getCurvePath(t), t),
    this._bottomFaceMaterial = e,
    t.material = e
}
getIO() {

    return P.instance()
}
_flipSwing(e) {

    const t = e ? [1,
        0,
        3,
        2] : [3,
        2,
        1,
        0];
    this.swing = t[this.swing]
}
_buildDefaultRectangleProfile() {

    const e = this.XLength,
    t = this.ZLength,
    o = function (e) {

        return (0, g.toPersistentPrecision)(e.x) + ", " + (0, g.toPersistentPrecision)(e.y)
    },
i = function (e) {

    return "L" + o(e)
},
n = .5 * e,
r = [{

        x: n,
        y: 0
    },
{

    x: n,
    y: t
},
{

    x: -n,
    y: t
},
{

    x: -n,
    y: 0
}];
r.push(r[0]);
let a = (s = r[0], "M" + o(s));
var s;
for (let e = 1, t = r.length; e < t; e++) a  +=  " " + i(r[e]);
return a
}
forEachMaterial(e, t) {

    e  &&  (super.forEachMaterial(e, t), this.bottomFaceMaterial  &&  e.call(t, this.bottomFaceMaterial), this.forEachFace((o => {

        o.material  &&  e.call(t, o.material)
    })))
}
}
M.SWING_SCALE_TABLE = [{

        x: 1,
        y: 1
    },
{

    x: 1,
    y: -1
},
{

    x: -1,
    y: -1
},
{

    x: -1,
    y: 1
}],
i([(0, f.EntityField)({

        postSet(e, t) {

            this._baseProfile = void 0
        }
})], M.prototype, "profile", void 0),
i([(0, f.EntityField)()], M.prototype, "swing", void 0),
i([(0, f.EntityField)({

        get() {

            return this._validateOpenStatus(), this.__isOpened
        },
    validate(e) {

        return !(e  &&  !this.canOpen()  &&  (C.Logger.console.assert(!e, `${
            this.tag
        } is not able to be opened!`), 1))
}
})], M.prototype, "isOpened", void 0),
i([(0, f.EntityField)({

        get() {

            return this._getAngle()
        },
    partialSet(e) {

        this.__angle = Math.abs(e)
    },
validate(e) {

    return (0, g.isZero)(e)  ||  this.canOpen() ? GeLib.MathUtils.largerOrEqual(e, -90)  &&  GeLib.MathUtils.smallerOrEqual(e, 90) : (C.Logger.console.assert(!1, `${
        this.tag
    } is not able to be opened!`), !1)
}
})], M.prototype, "angle", void 0),
i([(0, f.EntityField)({

        equals(e) {

            const t = this.__anchor;
            return (0, g.isSamePoint3)({

                x: e[0],
                y: e[1],
                z: e[2]
            }, {

            x: t[0],
            y: t[1],
            z: t[2]
        })
}
})], M.prototype, "anchor", void 0),
i([(0, f.EntityField)({

        equals(e) {

            const t = this.__anchorAxis;
            return (0, g.isSamePoint3)({

                x: e[0],
                y: e[1],
                z: e[2]
            }, {

            x: t[0],
            y: t[1],
            z: t[2]
        })
}
})], M.prototype, "anchorAxis", void 0),
i([(0, f.EntityField)({

        partialSet(e) {

            this._setThickness(e)
        },
    postSet(e, t) {

        this.dirtyGeometry()
    }
})], M.prototype, "thickness", void 0),
i([(0, f.EntityField)()], M.prototype, "archHeight", void 0),
i([(0, f.EntityField)({

        get() {

            return h.ContentUtil.isWallOpening(this) ? this.thickness : this.__YLength
        }
})], M.prototype, "YLength", void 0),
i([(0, f.EntityField)({

        get() {

            return h.ContentUtil.isSlabOpening(this) ? this.thickness : this.__ZLength
        }
})], M.prototype, "ZLength", void 0),
i([(0, f.EntityField)({

        postSet() {

            this._onDoorStoneMaterialStatusChanged();
            const e = this.getBottomFace();
            e  &&  e.dirtyGeometry()
        }
})], M.prototype, "doorStoneMaterialEnabled", void 0),
i([(0, f.EntityField)({

        prefix: "_",
        postSet(e, t) {

            this._onDefaultAlignChanged(e, t)
        }
})], M.prototype, "isDefaultAlign", void 0),
i([(0, f.EntityField)({

        prefix: "_",
        equals: e => !1,
        partialSet(e) {

            this._setBottomFaceMaterial(e)
        }
})], M.prototype, "bottomFaceMaterial", void 0),
i([(0, f.EntityField)()], M.prototype, "hostFace", void 0),
i([(0, f.EntityField)({

        get() {

            return this.getFaces(S.top)
        },
    partialSet(e) {

        this._setFaces(S.top, e)
    },
noEvent: !0
})], M.prototype, "topFaces", void 0),
i([(0, f.EntityField)({

        get() {

            return this.getFaces(S.bottom)
        },
    partialSet(e) {

        this._setFaces(S.bottom, e)
    },
noEvent: !0
})], M.prototype, "bottomFaces", void 0),
i([(0, f.EntityField)({

        get() {

            return this.getFaces(S.side)
        },
    partialSet(e) {

        this._setFaces(S.side, e)
    },
noEvent: !0
})], M.prototype, "sideFaces", void 0),
i([(0, f.EntityField)({

        get() {

            return isNaN(this.metadata.YLength) ? this.__YLength : this.metadata.YLength
        }
})], M.prototype, "frameWidth", void 0),
i([(0, f.EntityField)({

        get() {

            return this.__indent
        },
    partialSet(e) {

        this.__indent = e
    },
postSet(e, t) {

    this.dirtyGeometry()
}
})], M.prototype, "indent", void 0),
t.Opening = M
}
