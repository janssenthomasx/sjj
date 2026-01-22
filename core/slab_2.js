/**
 * Module: Slab
 * Original ID: 46385
 * Exports: Slab_IO, SlabFaceType, Slab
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
t.Slab_IO = t.SlabFaceType = t.Slab = void 0;
const n = o(99338),
r = o(17808),
a = o(20927),
s = o(97842),
l = o(55995),
c = o(41861);
var d;
! function (e) {

    e.top = "top",
    e.bottom = "bottom",
    e.side = "side"
}(d  ||  (d = {
})),
t.SlabFaceType = d,
Object.freeze(d);
class h extends n.Entity_IO {

    load(e, t, o, i) {

        super.load(e, t, o, i);
        const a = e;
        a.__height = t.height,
        a.__thickness = t.thickness,
        a.__baseProfile = n.Entity.loadFromDumpById(t.baseProfile, o, o.duringRestore, i),
        a._faces = {
        };
    for (const [e, s] of Object.entries(t.faces)) {

        a._faces[e] = {
        };
    for (const t of s) {

        const s = n.Entity.loadFromDumpById(t, o, o.duringRestore, i);
        s instanceof r.Face  &&  (a._faces[e][t] = s)
    }
}
a.openings = {
},
t.openings  &&  t.openings.forEach((e => {

    const t = n.Entity.loadFromDumpById(e, o);
    t  &&  (a.openings[e] = t)
})),
a._flag = a._flag & ~n.EntityFlagEnum.hidden
}
}
t.Slab_IO = h;
class u extends n.Entity {

    constructor(e = "") {

        super(e),
        this.__height = 0,
        this.__thickness = HSConstants.Constants.SLAB_THICKNESS,
        this._faces = {
        },
    this.__openings = {
    },
this.signalOpeningAdded = new l.Signal(this),
this.signalOpeningRemoved = new l.Signal(this)
}
get parents() {

    return this._parents
}
setFlagOn(e, t = !1) {

    e & n.EntityFlagEnum.hidden ? this.logger.error("slab should not be set to hidden!") : super.setFlagOn(e, t)
}
getBaseProfile() {

    return this.__baseProfile
}
_setBaseProfile(e) {

    const t = this.__baseProfile;
    this.__baseProfile = e,
    t  &&  this.removeChild(t),
    e  &&  this.addChild(e)
}
getThickness() {

    return this.thickness
}
get center() {

    const e = this.baseProfile.toPolygon();
    if (e.length < 1) return;
    const t = e.reduce(((e, t) => (e.x  +=  t.x, e.y  +=  t.y, e)), {

        x: 0,
        y: 0
    });
return t.x  /=  e.length,
t.y  /=  e.length,
t
}
get faces() {

    return this._faces
}
getFace(e) {

    for (const t in this._faces) {

        const o = Object.values(this._faces[t]).find((t => e   == =  t.id));
        if (o) return o
    }
}
getFaces(e) {

    return this._getFaces(e)
}
_getFaces(e) {

    const t = this._faces[e];
    return c.Logger.console.assert(Boolean(t), "Unknown face type in getFaces method."),
    t  ||  {
    }
}
getFaceType(e) {

    if (!e) return "";
    for (const t in this._faces)
    if (this._faces[t][e.id]) return t;
    return ""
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
static getMaterial(e) {

    return e ? e.material : void 0
}
destroy() {

    this._disposed  ||  (this._faces = {
    }, super.destroy())
}
getIO() {

    return h.instance()
}
forEachFace(e, t) {

    e  &&  Object.values(this._faces).forEach((o => {

        Object.values(o).forEach((o => {

            o instanceof r.Face ? e.call(t, o) : c.Logger.console.assert(!1, `${
                o ? o.tag : "face"
            }: invalid face!`)
    }))
}))
}
getBaseLayer() {

    let e;
    return Object.values(this.parents).forEach((t => {

        t.isFloorSlab(this)  &&  (e = t)
    })),
e
}
getUnderLayer() {

    let e;
    return Object.values(this.parents).forEach((t => {

        t.isCeilingSlab(this)  &&  (e = t)
    })),
e
}
getUniqueParent() {

    return this.logger.warning("slab can belong to 2 layers"),
    this.getBaseLayer()
}
verify() {

    if (!this._verifyBaseProfile()) return log.error(`${
        this.tag
    }: invalid baseProfile.`, "HSCore.Verify.Error", !0),
!1;
const e = this.getBaseLayer();
e  &&  this.thickness  ! ==   e.slabThickness  &&  (this.thickness = e.slabThickness),
HSCore.Util.Object.isNumber(this.height)  ||  (this.height = 0),
HSCore.Util.Object.isNumber(this.__thickness)  ||  (this.__thickness = HSConstants.Constants.SLAB_THICKNESS);
let t = !0;
for (const e of Object.values(this._faces))
for (const o of Object.keys(e)) {

    const i = e[o];
    i instanceof r.Face  &&  i.verify()  ||  (delete e[o], this.removeChild(i), t = !1, log.error(`${
        this.tag
    }: invalid child ${
    i.tag
}.`, "HSCore.Verify.Error", !0))
}
return t
}
hasOpening(e) {

    return this.__openings[e.id]   == =  e
}
_setOpenings(e) {

    const t = Object.values(this.__openings),
    o = Object.values(e),
    i = t.filter((e => !o.includes(e))),
    n = o.filter((e => !t.includes(e)));
    i.forEach((e => {

        this._removeOpening(e)
    })),
n.forEach((e => {

    this._addOpening(e)
}))
}
_addOpening(e) {

    return !(!e  ||  this.hasOpening(e)  ||  (this.__openings[e.id] = e, e.dirtyGeometry(), e.dirtyFaces(), this.dirtyGeometry(), this.signalOpeningAdded.dispatch({

        entity: e
    }), 0))
}
_removeOpening(e) {

    return !(!e  ||  !this.__openings[e.id]  ||  (delete this.__openings[e.id], this.dirtyGeometry(), this.signalOpeningRemoved.dispatch({

        entity: e
    }), 0))
}
_verifyBaseProfile() {

    if (!(this.__baseProfile instanceof a.Loop)) return !1;
    const e = this.__baseProfile.toPolygon();
    if (!e) return !1;
    const t = HSCore.Util.Math.getMassProperties(e)[0];
    return Math.abs(t) > HSConstants.Constants.MINIMUM_ROOMSIZE
}
forEachOpening(e, t) {

    c.Logger.console.assert(Boolean(e), "undefined callback"),
    e  &&  Object.values(this.__openings).forEach((o => {

        e.call(t, o)
    }))
}
}
i([(0, s.EntityField)()], u.prototype, "height", void 0),
i([(0, s.EntityField)()], u.prototype, "thickness", void 0),
i([(0, s.EntityField)({

        partialSet(e) {

            this._setBaseProfile(e)
        }
})], u.prototype, "baseProfile", void 0),
i([(0, s.EntityMapField)({

        get() {

            return this.getFaces(d.top)
        },
    partialSet(e) {

        this._setFaces(d.top, e)
    }
})], u.prototype, "topFaces", void 0),
i([(0, s.EntityMapField)({

        get() {

            return this.getFaces(d.bottom)
        },
    partialSet(e) {

        this._setFaces(d.bottom, e)
    }
})], u.prototype, "bottomFaces", void 0),
i([(0, s.EntityMapField)({

        get() {

            return this.getFaces(d.side)
        },
    partialSet(e) {

        this._setFaces(d.side, e)
    }
})], u.prototype, "sideFaces", void 0),
i([(0, s.EntityMapField)({

        partialSet(e) {

            this._setOpenings(e)
        },
    validate: e => Object.values(e).every((e => e instanceof HSCore.Model.Hole))
})], u.prototype, "openings", void 0),
t.Slab = u,
n.Entity.registerClass(HSConstants.ModelClass.Slab, u)
}
