/**
 * Module: module_45406
 * Original ID: 45406
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        PExtruding: () => h,
        PExtruding_IO: () => d
    }),
o(10501),
o(60537),
o(33307),
o(37475),
o(61227),
o(94448),
o(4968),
o(2121),
o(10993),
o(36410);
var i = o(67997),
n = o(24567),
r = o(40747),
a = o(38026),
s = o(40579),
l = o(97842),
c = o(46129);
class d extends i.PModel_IO {

    dump(e, t) {

        let o = !(arguments.length > 2  &&  void 0  ! ==   arguments[2])  ||  arguments[2],
        i = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : {
        };
    const n = super.dump(e, void 0, o, i),
    r = n[0];
    return r.height = e.__height.id,
    e.paths  &&  (r.paths = e.__paths.map((e => e.id))),
    t  &&  t(n, e),
    n
}
load(e, t) {

    let o = arguments.length > 2  &&  void 0  ! ==   arguments[2] ? arguments[2] : {
    };
super.load(e, t, o),
e.__paths = [],
t.paths.forEach((t => {

    let i = o.states[t];
    i  ||  (i = new a.ArrayState(t), o.states[i.id] = i, i.load(o.statesData[t], o)), i.bindObjectFieldChanged(e, "paths"), e.__paths.push(i)
})),
e.__height = o.states[t.height],
e.__height.bindObjectFieldChanged(e, "height")
}
}
class h extends i.PModel {

    constructor() {

        super(arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : "", arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : void 0),
        this.defineStateField("height", 0),
        this.defineField("paths", [], {

            set(e) {

                const t = this.paths,
                o = function (e) {

                    if (function (e) {

                        return e.reduce(((e, t) => e  &&  t instanceof a.ArrayState), !0)
                    }(e)) return e;
                if (t = e, Array.isArray(t)  &&  t.reduce(((e, t) => e  &&  Array.isArray(t)), !0)) {

                    if (function (e) {

                        return e.reduce(((e, t) => e  &&  t.reduce(((e, t) => e  &&  t instanceof s.PointState), !0)), !0)
                    }(e)) return e.map((e => {

                    const t = new a.ArrayState;
                    return e.forEach((e => {

                        t.addPoint(e)
                    })), t
            }));
        if (function (e) {

            return e.reduce(((e, t) => e  &&  t.reduce(((e, t) => e  &&  function (e) {

                return ["x", "y", "z"].reduce(((t, o) => t  &&  void 0  ! ==   e[o]), !0)
            }(t)), !0)), !0)
    }(e)) return c.StateUtil.pathsToArrayStates(e);
throw new Error("invalid", e)
}
throw new Error("invalid", e);
var t
}(e);
this.__paths = o, this.onFieldChanged("paths", t, o)
}
})
}
static create(e) {

    const t = new h;
    t.localId = e.localId,
    t.material = r.Material.create(e.material);
    const o = e.parameters;
    if (o) {

        if (t.__x.__value = void 0   == =  o.x  ||  null   == =  o.x ? 0 : o.x, t.__y.__value = void 0   == =  o.y  ||  null   == =  o.y ? 0 : o.y, t.__z.__value = void 0   == =  o.z  ||  null   == =  o.z ? 0 : o.z, !o.paths  ||  !Array.isArray(o.paths)) throw new Error("not a valid paths: ", o.paths);
        t.__paths = o.paths,
        t.__height.__value = o.height ? o.height : 0
    }
return t
}
defineValueProperties() {

    const e = {
    };
Object.keys(i.PModelValueProperties).forEach((t => {

    const o = "".concat(t, "Value");
    e[o] = {

        initialValue: void 0,
        get: () => {

            const e = this.getUniqueParent();
            if (e instanceof HSCore.Model.PAssembly) {

                const o = "".concat(this.localId, "_").concat(i.PModelValueProperties[t]);
                if (e.states[o]) return e.states[o].__value
            }
        return this[t]
    }
}
})),
(0, l.defineFields)(this, e)
}
verify() {

    let e = super.verify();
    return !(!e  ||  (this.__height  &&  this.__height.verify() ? this.__paths  &&  this.__paths.length > 0 ? (e = this.__paths.every((e => e.verify())), !e  &&  (log.error("".concat(this.tag, ": invalid path."), "HSCore.Verify.Error", !0), 1)) : (log.error("".concat(this.tag, ": invalid path."), "HSCore.Verify.Error", !0), 1) : (log.error("".concat(this.tag, ": invalid height."), "HSCore.Verify.Error", !0), 1)))
}
getIO() {

    return d.instance()
}
update(e) {

    const {

        height: t,
        paths: o
    } = e;
t  &&  (this.height = t),
o  &&  (this.paths = o)
}
isContentInRoom(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return this.getUniqueParent().isContentInRoom(e, t)
}
isContentInLoop(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return this.getUniqueParent().isContentInLoop(e, t)
}
refreshBoundInternal() {

    const e = this.getTopPaths(),
    t = HSCore.Util.Collision.getPolygonBound(e[0]);
    this.outline[3] = {

        x: t.minx,
        y: t.maxy
    },
this.outline[2] = {

    x: t.maxx,
    y: t.maxy
},
this.outline[1] = {

    x: t.maxx,
    y: t.miny
},
this.outline[0] = {

    x: t.minx,
    y: t.miny
},
this.boundInternal.reset();
for (let e = 0; e < 4; ++e) this.boundInternal.appendPoint(this.outline[e])
}
onFieldChanged(e, t, o) {

    "paths"  ! ==   e  &&  "height"  ! ==   e  ||  (this.dirty(), this.signalGeometryChanged.dispatch()),
    super.onFieldChanged(e, t, o)
}
getPaths() {

    return this.paths.map((e => e.toArray()))
}
getTopPaths() {

    const e = this.paths.map((e => e.toArray()));
    if (!this._direction) return e;
    const t = new THREE.Vector3(this._direction.x, this._direction.y, this._direction.z).normalize();
    if (GeLib.VectorUtils.isSameDirection(t, new THREE.Vector3(0, 0, 1))  ||  GeLib.VectorUtils.isSameDirection(t, new THREE.Vector3(0, 0, -1))) return e;
    const o = this._getPolygonBoundingBox3d(e[0]);
    return GeLib.VectorUtils.isSameDirection(t, new THREE.Vector3(1, 0, 0)) ? [
        [{

                x: o.square.minX,
                y: o.square.maxY
            },
        {

            x: o.square.minX,
            y: o.square.minY
        },
    {

        x: o.square.minX + this.height,
        y: o.square.minY
    },
{

    x: o.square.minX + this.height,
    y: o.square.maxY
}]
] : GeLib.VectorUtils.isSameDirection(t, new THREE.Vector3(-1, 0, 0)) ? [
[{

        x: o.square.minX - this.height,
        y: o.square.maxY
    },
{

    x: o.square.minX - this.height,
    y: o.square.minY
},
{

    x: o.square.minX,
    y: o.square.minY
},
{

    x: o.square.minX,
    y: o.square.maxY
}]
] : (assert(!1, "unhandled direction"), e)
}
forEachState(e) {

    this.paths.forEach((t => {

        t.children  &&  t.children.forEach((t => {

            e(t)
        })), e(t)
}))
}
forEachPath(e) {

    const t = this.getFirstParent(),
    o = this.__paths.value;
    t.forEachChild((t => {

        -1  ! ==   o.indexOf(t.localId)  &&  e(t)
    }))
}
setDirection(e) {

    this._direction = e,
    this._invalidateSubgraph()
}
_getPolygonBoundingBox3d(e) {

    if (!e  ||  e.length  <=  2) return;
    let t = -1 / 0,
    o = -1 / 0,
    i = -1 / 0,
    n = 1 / 0,
    r = 1 / 0,
    a = 1 / 0;
    const s = {
    };
for (let s = 0, l = e.length; s < l; s++) t = Math.max(e[s].x, t),
n = Math.min(e[s].x, n),
o = Math.max(e[s].y, o),
r = Math.min(e[s].y, r),
i = Math.max(e[s].z, i),
a = Math.min(e[s].z, a);
return s.square = {

    maxX: t,
    maxY: o,
    minX: n,
    minY: r,
    minZ: a,
    maxZ: i
},
s.center = {

    x: (n + t) / 2,
    y: (o + r) / 2,
    z: (i + a) / 2
},
s.XSize = t - n,
s.YSize = o - r,
s.ZSize = i - a,
s
}
}
n.Entity.registerClass(HSConstants.ModelClass.NgPExtruding, h)
}
