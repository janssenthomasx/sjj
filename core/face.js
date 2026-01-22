/**
 * Module: Face
 * Original ID: 17808
 * Exports: Face_IO, Face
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
t.Face_IO = t.Face = void 0;
const n = o(99338),
r = o(20927),
a = o(40747),
s = o(55995),
l = o(97842),
c = o(72132),
d = o(41861);
class h extends n.Entity_IO {

    load(e, t, o, i) {

        super.load(e, t, o, i);
        const r = e;
        r.__outerLoop = n.Entity.loadFromDumpById(t.outerLoop, o),
        r.__innerLoops = {
        },
    t.innerLoops  &&  t.innerLoops.forEach((e => {

        const t = n.Entity.loadFromDumpById(e, o);
        t  &&  (r.__innerLoops[t.id] = t)
    }))
}
}
t.Face_IO = h;
class u extends n.Entity {

    constructor(e = "") {

        super(e),
        this.__innerLoops = {
        },
    this.__contents = {
    },
this.signalContentAdded = new s.Signal(this),
this.signalContentRemoved = new s.Signal(this),
this.signalCustomizedWallAttachedModelAdded = new s.Signal(this),
this.signalCustomizedWallAttachedModelRemoved = new s.Signal(this),
this._signalHook = new s.SignalHook(this),
this._materialSignalHook = new s.SignalHook(this)
}
get children() {

    return this._children
}
getOuterLoop() {

    return this.outerLoop
}
_setOuterLoop(e) {

    const t = this.__outerLoop;
    this.__outerLoop = e,
    t  &&  this.removeChild(t),
    e  &&  this.addChild(e)
}
getInnerLoops() {

    return this.innerLoops
}
_setInnerLoops(e) {

    if ("object"  !=  typeof e) return void d.Logger.console.assert(!1, "invalid input!");
    const t = Object.values(this.__innerLoops),
    o = Object.values(e),
    i = t.filter((e => !o.includes(e))),
    n = o.filter((e => !t.includes(e)));
    i.forEach((e => {

        delete this.__innerLoops[e.id], this.removeChild(e)
    })),
n.forEach((e => {

    this.__innerLoops[e.id] = e, this.addChild(e)
}))
}
isSameInnerLoops(e, t) {

    return JSON.stringify(Object.keys(e))   == =  JSON.stringify(Object.keys(t))
}
removeInnerLoop(e) {

    if (!e  ||  !this.hasChild(e)) return !1;
    const t = Object.assign({
    }, this.innerLoops);
return delete t[e.id],
this.innerLoops = t,
!0
}
updateOuterLoopByPoints(e) {

    this.outerLoop = r.Loop.createFromPoints(e)
}
getOuterLoopVertices() {

    return this.__outerLoop ? this.__outerLoop.getLoopVertices() : []
}
getOuterLoopPolygon() {

    return this.__outerLoop ? this.__outerLoop.toPolygon() : void 0
}
getClipFacePolygon() {

    const e = this.__outerLoop ? this.__outerLoop.toPolygon() : void 0;
    HSCore.Util.Math.isClockwise(e)  &&  e.reverse();
    const t = [];
    for (const e in this.__innerLoops) {

        const o = this.__innerLoops[e];
        if (o instanceof r.Loop  &&  o.verify()  &&  o.toPolygon()) {

            const e = o.toPolygon();
            HSCore.Util.Math.isClockwise(e)  ||  e.reverse(),
            t.push(e)
        }
}
return {

    outer: e,
    holes: t
}
}
toDiscretePolygon() {

    return this.getOuterLoopPolygon()  ||  []
}
getMassProps() {

    const e = this.getOuterLoopPolygon();
    return e ? HSCore.Util.Math.getMassProperties(e) : []
}
forEachVertex(e, t) {

    this.outerLoop  &&  (this.outerLoop.forEachVertex((o => {

        e.call(t, o)
    })), this.innerLoops  &&  Object.values(this.innerLoops).forEach((o => {

    o.forEachVertex((o => {

        e.call(t, o)
    }))
})))
}
getMaterial() {

    return this.material
}
setMaterial(e) {

    this.material = e
}
onChildRemoved(e) {

    e instanceof r.Loop  &&  (e   == =  this.__outerLoop ? this.outerLoop = void 0 : this.removeInnerLoop(e)),
    super.onChildRemoved(e)
}
destroy() {

    if (this._disposed) return;
    this.__contents = {
    };
const e = this;
e._signalHook.dispose(),
e._signalHook = void 0,
e._materialSignalHook.dispose(),
e._materialSignalHook = void 0,
e.signalContentAdded.dispose(),
e.signalContentAdded = void 0,
e.signalContentRemoved.dispose(),
e.signalContentRemoved = void 0,
e.signalCustomizedWallAttachedModelAdded.dispose(),
e.signalCustomizedWallAttachedModelAdded = void 0,
e.signalCustomizedWallAttachedModelRemoved.dispose(),
e.signalCustomizedWallAttachedModelRemoved = void 0,
super.destroy()
}
verify(e = {
}) {

if (!this.getUniqueParent()) return log.error(`${
    this.tag
} doesn't have valid parent.`, "HSCore.Verify.Error", !0),
!1;
if (!(this.__outerLoop instanceof r.Loop)) return log.error(`${
    this.tag
}: invalid outerLoop.`, "HSCore.Verify.Error", !0),
!1;
if (!this.__outerLoop.verify()) return !1;
if (!this.__outerLoop.toPolygon()) return !1;
this.__innerLoops  ||  (this.__innerLoops = {
});
const t = [],
o = [];
for (const e in this.__innerLoops) {

    const i = this.__innerLoops[e];
    i instanceof r.Loop  &&  i.verify()  &&  i.toPolygon()  ||  (o.push(e), t.push(i))
}
return t.forEach((e => {

    this.removeChild(e)
}), this),
o.forEach((e => {

    delete this.__innerLoops[e]
}), this),
this.material  &&  !e.ignoreMaterial  &&  this.material.verify(),
!0
}
refreshBoundInternal() {

    const e = this.boundInternal;
    e.reset(),
    this.outerLoop ? this.outerLoop.forEachVertex((function (t) {

        e.appendPoint(t)
    })) : d.Logger.console.assert(!1, `${
    this.tag
}: undefined outerLoop!`)
}
getIO() {

    return h.instance()
}
validateGeometry() {

    return this.outerLoop  &&  this.outerLoop.root
}
setContents(e) {

    this.contents = e
}
addContent(e) {

    if (!e) return !1;
    const t = this.__contents[e.id];
    if (t) return t   == =  e  ||  (d.Logger.console.assert(!1, "different content object with the same id."), !1);
    if (!this.canAddContent(e)) return !1;
    const o = Object.assign({
    }, this.__contents);
return o[e.id] = e,
this.contents = o,
!0
}
canAddContent(e) {

    return e instanceof c.Content
}
removeContent(e) {

    if ("string"  ==  typeof e  &&  (e = this.__contents[e]), !e) return !1;
    const t = this.__contents[e.id];
    if (!t) return !0;
    t  ! ==   e  &&  d.Logger.console.assert(!1, "different content object with the same id.");
    const o = Object.assign({
    }, this.__contents);
return delete o[e.id],
this.contents = o,
!0
}
hasContent(e, t = !0) {

    return !!e  &&  (!!this.__contents[e.id]  ||  t  &&  Object.values(this.__contents).some((o => o.hasContent  &&  o.hasContent(e, t))))
}
_setContents(e) {

    const t = Object.values(this.__contents),
    o = Object.values(e),
    i = t.filter((e => !o.includes(e))),
    n = o.filter((e => !t.includes(e)));
    i.forEach((e => {

        this._removeContent(e)
    })),
n.forEach((e => {

    this._addContent(e)
}))
}
_addContent(e) {

    if (!this.canAddContent(e)) return !1;
    if (this.__contents[e.id]) return !0;
    this.__contents[e.id] = e;
    const t = e.contentType;
    return (t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFeaturewall)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFloor)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFixedFurniture))  &&  this.signalCustomizedWallAttachedModelAdded.dispatch({

        customizedModel: e
    }),
this.signalContentAdded.dispatch({

    content: e
}),
!0
}
_removeContent(e) {

    if (!e  ||  !this.__contents[e.id]) return !1;
    delete this.__contents[e.id];
    const t = e.contentType;
    return (t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFeaturewall)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFloor)  ||  t.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedFixedFurniture))  &&  this.signalCustomizedWallAttachedModelRemoved.dispatch({

        customizedModel: e
    }),
this.signalContentRemoved.dispatch({

    content: e
}),
!0
}
forEachContent(e, t) {

    e ? Object.values(this.__contents).forEach((o => {

        e.call(t, o)
    })) : d.Logger.console.assert(!1, "undefined callback")
}
static create(e, t, o) {

    const i = new u;
    return u._initFace(i, e, t, o),
    i
}
static _initFace(e, t, o, i) {

    if (Array.isArray(t)) t.forEach((t => {

        e.__innerLoops[t.id] = t, e.addChild(t)
    }));
else {

    e.__innerLoops = t;
    for (const o of Object.values(t)) e.addChild(o)
}
e.__outerLoop = o,
e.addChild(o),
i  &&  (e.__material = a.Material.create(i)),
e._materialSignalHook.listen(e.material.signalDirty, e.dirtyMaterial)
}
}
i([(0, l.EntityField)({

        partialSet(e) {

            this._setOuterLoop(e)
        }
})], u.prototype, "outerLoop", void 0),
i([(0, l.EntityField)({

        partialSet(e) {

            this._setInnerLoops(e)
        }
})], u.prototype, "innerLoops", void 0),
i([(0, l.EntityField)({

        get() {

            return this.__material  ||  (this.__material = a.Material.create(HSConstants.Constants.DEFAULT_WALL_INNER_MATERIAL)), this.__material
        },
    preSet() {

        this._materialSignalHook.unlistenAll()
    },
postSet(e, t) {

    this.dirtyMaterial(), this.__material  &&  (this._materialSignalHook.listen(this.__material.signalDirty, this.dirtyMaterial), this.__material.dirtyGussetSurface())
},
validate(e) {

    return !e  ||  e instanceof a.Material  ||  (log.error(`${
        this.tag
    }: try to set ${
    e.tag
} as Material.`, "Data.Error"), !1)
}
})], u.prototype, "material", void 0),
i([(0, l.EntityField)({

        partialSet(e) {

            this._setContents(e)
        }
})], u.prototype, "contents", void 0),
t.Face = u,
n.Entity.registerClass(HSConstants.ModelClass.NgFace, u)
}
