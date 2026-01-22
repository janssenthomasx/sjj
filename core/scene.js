/**
 * Module: Scene
 * Original ID: 61537
 * Exports: Scene_IO, Scene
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
t.Scene_IO = t.Scene = void 0;
const n = o(99338),
r = o(46612),
a = o(55995),
s = o(97842),
l = o(16574);
class c extends n.Entity_IO {

    load(e, t, o, i) {

        super.load(e, t, o, i);
        const a = e;
        for (const e of t.layers) a._layers[e] = n.Entity.loadFromDumpById(e, o, !1, i);
        if (a._rootLayer = n.Entity.loadFromDumpById(t.rootLayer, o, !1, i), a._activeLayer = n.Entity.loadFromDumpById(t.activeLayer, o, !1, i), a._ceilingLayer = n.Entity.loadFromDumpById(t.ceilingLayer, o, !1, i), a._outdoorLayer = n.Entity.loadFromDumpById(t.outdoorLayer, o, !1, i), !a._ceilingLayer) {

            const e = r.Layer.create();
            a._ceilingLayer = e,
            a._layers[e.id] = e,
            a.addChild(e, !1)
        }
    if (t.previewLayer) {

        const e = r.Layer.create(t.previewLayer);
        a._previewLayer = e,
        a.addChild(e, !1)
    }
try {

    a._migrateCeiling(t, o),
    a._migrateLayers(t, o),
    a._migrateWalls(t, o)
} catch (e) {

e instanceof Error  &&  log.error(`Floorplan throws '${
    e.stack
}' while doing migration`, "HSCore.Load.Error")
}
}
}
t.Scene_IO = c;
class d extends n.Entity {

    constructor(e = "") {

        super(e),
        this._layers = {
        },
    this.__baseHeight = 0,
    this.signalActiveLayerChanged = new a.Signal(this),
    this.signalLayerAdded = new a.Signal(this),
    this.signalBaseHeightChanged = new a.Signal(this)
}
isRoot() {

    return !0
}
destroy() {

    if (this._disposed) return;
    const e = this;
    e.signalActiveLayerChanged.dispose(),
    e.signalActiveLayerChanged = void 0,
    e.signalLayerAdded.dispose(),
    e.signalLayerAdded = void 0,
    e.signalBaseHeightChanged.dispose(),
    e.signalBaseHeightChanged = void 0,
    this._rootLayer = void 0,
    this._outdoorLayer = void 0,
    this._ceilingLayer = void 0,
    this._activeLayer = void 0,
    this._previewLayer = void 0,
    this._layers = {
    },
super.destroy()
}
getBaseHeight() {

    return this.baseHeight
}
get lastLayer() {

    let e = this._rootLayer;
    for (; e  &&  e.next;) e = e.next;
    return e
}
get lowestLayer() {

    let e = this._rootLayer;
    for (; e  &&  e.prev;) e = e.prev;
    return e
}
get previewLayer() {

    return this._previewLayer  ||  (this._previewLayer = r.Layer.create(), this.addChild(this._previewLayer)),
    this._previewLayer
}
getLayerAltitude(e) {

    if (this.ceilingLayer   == =  e) {

        const t = this.lastLayer;
        return this.getLayerAltitude(t) + t.height + e.slabThickness
    }
if (!(this._rootLayer  &&  e  ! ==   this._rootLayer  &&  e instanceof r.Layer  &&  e  ! ==   this._previewLayer  &&  e  ! ==   this._outdoorLayer)) return this.__baseHeight;
let t = this.__baseHeight + this._rootLayer.height,
o = this._rootLayer.next;
for (; o;) {

    if (e   == =  o) return t + o.slabThickness;
    t  +=  o.height + o.slabThickness,
    o = o.next
}
for (t = this.__baseHeight - this._rootLayer.slabThickness, o = this._rootLayer.prev; o;) {

    if (e   == =  o) return t - o.height;
    t  -=  o.height + o.slabThickness,
    o = o.prev
}
return t
}
isUndergroundLayer(e) {

    let t = this._rootLayer.prev;
    for (; t;) {

        if (e   == =  t) return !0;
        t = t.prev
    }
return !1
}
isSurfaceLayer(e) {

    let t = this._rootLayer;
    for (; t;) {

        if (e   == =  t) return !0;
        t = t.next
    }
return !1
}
_addLayer(e) {

    if (!e) return !1;
    const t = Object.assign({
    }, this._layers);
return t[e.id] = e,
this.layers = t,
!0
}
_setCeilingLayer(e) {

    this._ceilingLayer = e,
    this._addLayer(e)
}
_setLayers(e) {

    const t = Object.values(this._layers),
    o = Object.values(e),
    i = t.filter((e => !o.includes(e))),
    n = o.filter((e => !t.includes(e)));
    i.forEach((e => {

        delete this._layers[e.id], this.removeChild(e)
    })),
n.forEach((e => {

    this._layers[e.id] = e, this.addChild(e)
}))
}
findLayer(e, t) {

    if (e) return Object.values(this._layers).find(e, t)
}
forEachLayer(e, t) {

    e  &&  Object.values(this._layers).forEach((function (o) {

        e.call(t, o)
    }), this)
}
getLayersInOrder() {

    const e = [];
    let t = this.rootLayer.prev;
    for (; t;) e.push(t),
    t = t.prev;
    for (e.reverse(), e.push(this.outdoorLayer), t = this.rootLayer; t;) e.push(t),
    t = t.next;
    return e.push(this.ceilingLayer),
    e
}
getIO() {

    return c.instance()
}
verify() {

    this._rootLayer instanceof r.Layer  ||  (log.error(`${
        this.tag
    }: invalid rootLayer.`, "HSCore.Verify.Error", !0), this._rootLayer = r.Layer.create()),
this._ceilingLayer instanceof r.Layer  ||  (log.error(`${
    this.tag
}: invalid ceilingLayer.`, "HSCore.Verify.Error", !0), this._ceilingLayer = r.Layer.create()),
this._outdoorLayer instanceof r.Layer  ||  (log.error(`${
    this.tag
}: invalid outdoorLayer.`, "HSCore.Verify.Error", !0), this._outdoorLayer = r.Layer.create()),
this._activeLayer instanceof r.Layer  ||  (log.error(`${
    this.tag
}: invalid activeLayer.`, "HSCore.Verify.Error", !0), this._activeLayer = this.rootLayer);
const e = this.getLayersInOrder().filter((e => e instanceof r.Layer  &&  e.verify()));
return this._layers = {
},
this._children = {
},
e.forEach((e => {

    this._layers[e.id] = e, this.addChild(e);
    const t = l.LayerUtil.getUnderLayer(e);
    if (t) {

        const o = new Set;
        t.forEachCeilingSlab((e => o.add(e))), e.forEachFloorSlab((e => o.add(e)));
        const i = Array.from(o);
        t.setCeilingSlabs(i), e.setFloorSlabs(i)
    }
}), this),
!0
}
forEachPoint(e, t) {

    e  &&  this.forEachLayer((o => {

        o.forEachWall((o => {

            e.call(t, o.from), e.call(t, o.to)
        }))
}))
}
_migrateCeiling(e, t) {

    if (HSCore.Util.Version.isEarlierThan(t.version, "0.3")) {

        const e = e => {

            if (!e  ||  e instanceof HSCore.Model.Ceiling) return;
            const t = e.getUniqueParent();
            if (!t) return;
            const o = HSCore.Model.Ceiling.create(e.innerLoops, e.outerLoop, e.material),
            i = HSCore.Model.SlabFaceType.bottom;
            t.addFace(i, o),
            t.removeFace(i, e)
        };
    this.forEachFloor((t => {

        const o = HSCore.Util.Floor.getFloorCeiling(t);
        e(o)
    }))
}
}
_migrateWalls(e, t) {

    HSCore.Util.Version.isEarlierThan(t.version, "0.4")  &&  this.forEachWall((e => {

        e.updateFaces()
    }))
}
_migrateLayers(e, t) {

    HSCore.Util.Version.isEarlierThan(t.version, "0.2")  &&  (this.forEachLayer((e => {

        const t = Object.values(e.slabs);
        e.setFloorSlabs(t)
    })), this.forEachLayer((e => {

    const t = l.LayerUtil.getUnderLayer(e);
    if (t) {

        const o = Object.values(e.floorSlabs);
        t.setCeilingSlabs(o)
    }
})))
}
forEachFloor(e, t) {

    e  &&  this.forEachLayer((o => {

        o.forEachFloor((o => {

            e.call(t, o)
        }))
}))
}
forEachWall(e, t) {

    e  &&  this.forEachLayer((o => {

        o.forEachWall((o => {

            e.call(t, o)
        }))
}))
}
}
i([(0, s.EntityField)({

        prefix: "_",
        validate(e) {

            return !e  ||  e instanceof r.Layer  &&  e  ! ==   this._outdoorLayer
        }
})], d.prototype, "rootLayer", void 0),
i([(0, s.EntityField)({

        prefix: "_",
        validate: e => !e  ||  e instanceof r.Layer
    })], d.prototype, "outdoorLayer", void 0),
i([(0, s.EntityField)({

        prefix: "_",
        partialSet(e) {

            this._setCeilingLayer(e)
        },
    validate(e) {

        return !e  ||  e instanceof r.Layer  &&  e  ! ==   this._outdoorLayer
    }
})], d.prototype, "ceilingLayer", void 0),
i([(0, s.EntityField)({

        prefix: "_",
        validate(e) {

            return !e  ||  e instanceof r.Layer  &&  e  ! ==   this._outdoorLayer
        }
})], d.prototype, "activeLayer", void 0),
i([(0, s.EntityMapField)({

        prefix: "_",
        partialSet(e) {

            this._setLayers(e)
        }
})], d.prototype, "layers", void 0),
i([(0, s.EntityField)()], d.prototype, "baseHeight", void 0),
t.Scene = d,
n.Entity.registerClass(HSConstants.ModelClass.Scene, d)
}
