/**
 * Module: MeshLight
 * Original ID: 7418
 * Exports: MeshLight_IO, MeshLight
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
t.MeshLight_IO = t.MeshLight = void 0;
const n = o(3577),
r = o(24567),
a = o(55995),
s = o(97842),
l = o(55256),
c = .01;
class d extends n.Light_IO {

    dump(e, t, o = !0, i = {
    }) {

    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.contentID = e.contentID,
    r.paths = e.paths,
    r.bandIndex = e.bandIndex,
    t  &&  t(n, e),
    n
}
load(e, t, o = {
}) {

super.load(e, t, o);
const i = e;
i.__contentID = t.contentID,
i.paths = t.paths,
e.paths  &&  e.paths.length > 0  &&  e.paths[0].paths.length > 0  &&  void 0   == =  e.paths[0].paths[0].startPoint.x  &&  (e.paths = void 0),
i.__bandIndex = t.bandIndex
}
postLoad(e, t) {

    if (super.postLoad(e, t), e.setHostId(e.contentID, !0), HSCore.Util.Version.isEarlierThan(t.version, "0.5")) {

        const t = e.getLength();
        t  &&  (e.intensity = Math.round(e.intensity / t))
    }
}
}
t.MeshLight_IO = d;
class h extends n.Light {

    constructor(e = "", t = void 0) {

        super(e, t),
        this.type = n.LightTypeEnum.MeshLight,
        this.paths = void 0,
        this._pathsSignalHook = new a.SignalHook(this)
    }
static create() {

    const e = new h;
    return e.reset(),
    e
}
static get defaultIntensity() {

    return 500
}
isVirtual() {

    return !1
}
hasAreaSize() {

    return !0
}
reset() {

    super.reset(),
    this.contentID = void 0,
    this.bandIndex = -1,
    this.intensity = h.defaultIntensity
}
getIO() {

    return d.instance()
}
refreshBoundInternal() {

    const e = this.getPaths(),
    t = this.boundInternal;
    t.reset();
    let o = Number.MAX_VALUE,
    i = -Number.MAX_VALUE,
    n = -Number.MAX_VALUE,
    r = Number.MAX_VALUE;
    e.forEach((e => {

        e.forEach((e => {

            o = Math.min(o, Math.min(e[0].x, e[1].x)), i = Math.max(i, Math.max(e[0].x, e[1].x)), n = Math.max(n, Math.max(e[0].y, e[1].y)), r = Math.min(r, Math.min(e[0].y, e[1].y))
        }))
})),
this.outline[0] = {

    x: o,
    y: n
},
this.outline[1] = {

    x: i,
    y: n
},
this.outline[2] = {

    x: i,
    y: r
},
this.outline[3] = {

    x: o,
    y: r
};
for (let e = 0; e < 4; ++e) t.appendPoint(this.outline[e])
}
getHost() {

    var e;
    if (!this.contentID) return;
    const t = this.getUniqueParent();
    if (!t  ||  !t.contents) return;
    const o = t.contents[this.contentID];
    if (o instanceof HSCore.Model.CustomizedModel  ||  o instanceof HSCore.Model.NCustomizedFeatureModel) return o;
    for (const o of (null   == =  (e = t.parent)  ||  void 0   == =  e ? void 0 : e.getCustomizedPms())  ||  [])
    for (const e of o.getAllChildren())
    if (e.id   == =  this.contentID) return e
}
getPaths() {

    var e;
    if (!this.paths) return [];
    const t = this.getHost();
    if (!t) return [];
    const {

        x: o,
        y: i,
        rotation: n
    } = t,
r = new HSCore.Util.Math.Vec2(o, i),
a = this.getHost() instanceof HSCore.Model.CustomizedPMInstanceModel,
s = this.getHost() instanceof HSCore.Model.NCustomizedCeilingModel  ||  this.getHost() instanceof HSCore.Model.NCustomizedParametricCeiling  ||  this.getHost() instanceof HSCore.Model.NCustomizedBackgroundWall,
c = (e, t, o) => {

    if (a) return new HSCore.Util.Math.Vec2(t.x, -t.y);
    let i = new HSCore.Util.Math.Vec2(t.x, -t.y);
    return s  &&  (i = new HSCore.Util.Math.Vec2(t.x, t.y)),
    i.rotate(HSCore.Util.Math.toRadians(e)),
    i.add(o)
};
let d = [];
if (d = this.paths.reduce(((e, t) => {

    const o = t.paths.reduce(((e, t) => {

        const o = [c(n, t.startPoint, r), c(n, t.endPoint, r)];
        return e.push(o), e
    }), []);
return e.push(o), e
}), []), void 0  ! ==   this.paths[0].contours) {

const t = (null   == =  (e = this.paths[0])  ||  void 0   == =  e ? void 0 : e.contours).map((e => {

    const t = [];
    return new l.Loop(e).getAllCurves().map((e => {

        const o = e.getStartPt(),
        i = e.getEndPt();
        t.push({

            startPoint: o,
            endPoint: i
        })
})), t
}));
d = t.reduce(((e, t) => {

    const o = t.reduce(((e, t) => {

        const o = [c(n, t.startPoint, r), c(n, t.endPoint, r)];
        return e.push(o), e
    }), []);
return e.push(o), e
}), [])
}
return d
}
getLength() {

    let e,
    t = this.paths;
    if (!t) {

        const e = this.getHost();
        if (!e) return;
        t = e.getLightBandBottomProjection()
    }
return t  &&  (e = t.reduce(((e, t) => e + t.perimeter), 0), this.paths = t),
e
}
setRemoved() {

    this.paths = [],
    this.bandIndex = -1,
    this.setFlagOn(HSCore.Model.EntityFlagEnum.removed),
    this._pathsSignalHook  &&  this._pathsSignalHook.unlistenAll(),
    this.dirtyGeometry()
}
updateByPaths(e) {

    if (!e  ||  0   == =  e.length) return void this.setRemoved();
    if (this.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return;
    if (!this.paths  ||  1  ! ==   this.paths.length) return this.paths = e,
    void (void 0  ! ==   this.paths.eleId ? this.bandIndex = this.paths.eleId : this.bandIndex = 1   == =  this.paths.length ? 0 : -1);
    const t = this.paths[0];
    if (!t.paths) return void this.setRemoved();
    const o = [];
    t.paths.forEach((e => {

        const t = e.startPoint._data ? e.startPoint._data[0] : e.startPoint.x,
        i = e.startPoint._data ? e.startPoint._data[1] : e.startPoint.y,
        n = e.endPoint._data ? e.endPoint._data[0] : e.endPoint.x,
        r = e.endPoint._data ? e.endPoint._data[1] : e.endPoint.y,
        a = new THREE.Vector2(t, i),
        s = new THREE.Vector2(n, r);
        o.find((e => HSCore.Util.Math.isSamePoint(a, e, c)))  ||  o.push(a), o.find((e => HSCore.Util.Math.isSamePoint(s, e, c)))  ||  o.push(s)
    }));
const i = [];
if (e.forEach(((e, n) => {

    if (!e.paths  ||  e.paths.length  ! ==   t.paths.length) return !1;
    if (!HSCore.Util.Math.nearlyEquals(e.distance, t.distance, c)) return !1;
    if (o.every((t => !!e.paths.find((e => HSCore.Util.Math.isSamePoint(t, e.startPoint, c)  ||  HSCore.Util.Math.isSamePoint(t, e.endPoint, c)))))) {

        let t = n;
        void 0  ! ==   e.eleId  &&  (t = e.eleId), i.push(t)
    }
})), 0  ! ==   i.length) {

if (1  ! ==   i.length  &&  this.bandIndex  &&  -1  ! ==   this.bandIndex) {

    const e = i.findIndex((e => null  !=  this.bandIndex  &&  e > this.bandIndex));
    this.bandIndex = -1   == =  e ? i[i.length - 1] : e > 0 ? i[e - 1] : i[0]
} else this.bandIndex = i[0];
this.dirtyPosition()
} else this.setRemoved()
}
onPathsChanged() {

    if (this.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return void this.setRemoved();
    const e = this.getHost();
    if (!e) return void this.setRemoved();
    const t = e.getLightBandBottomProjection();
    this.updateByPaths(t)
}
setHostId(e, t) {

    if (!t  &&  e   == =  this.contentID) return;
    this._pathsSignalHook  &&  this._pathsSignalHook.unlistenAll(),
    this.contentID = e;
    const o = this.getHost();
    if (o) {

        if (!(o instanceof HSCore.Model.CustomizedPMInstanceModel)  ||  o.isDiyDocOpened()) {

            const e = o.getLightBandBottomProjection();
            this.updateByPaths(e)
        }
    this.isFlagOff(HSCore.Model.EntityFlagEnum.removed)  &&  this._pathsSignalHook  &&  this._pathsSignalHook.listen(o.signalWebCADDocChanged, this.onPathsChanged)
}
}
destroy() {

    this._disposed  ||  (this._pathsSignalHook  &&  this._pathsSignalHook.dispose(), this._pathsSignalHook = void 0, super.destroy())
}
getRenderParameters() {

    const e = super.getRenderParameters();
    return e.temperature = this.getTemperature(),
    e.intensity = this.intensity * this.getLength(),
    e.entityId = this.contentID,
    e.close = this.close,
    e.rgb = this.rgb,
    e
}
}
i([(0, s.EntityField)()], h.prototype, "bandIndex", void 0),
t.MeshLight = h,
r.Entity.registerClass(HSConstants.ModelClass.NgMeshLight, h)
}
