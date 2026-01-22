/**
 * Module: CurtainHandler
 * Original ID: 12812
 * Exports: CurtainHandler
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CurtainHandler = void 0;
const i = o(34724);
t.CurtainHandler = class {

    constructor(e) {

        this.content = e
    }
_boundDataInitial(e) {

    if (!e.metadata  ||  !e.metadata.extension) return;
    const t = e.metadata.extension.objInfo.bounding;
    if (!t) return;
    const o = new Map,
    i = new THREE.Box3;
    t.forEach((e => {

        o.set(e.obj_name, {

            max_vertex: {

                x: e.max_vertex.x / 100,
                y: e.max_vertex.y / 100,
                z: e.max_vertex.z / 100
            },
        min_vertex: {

            x: e.min_vertex.x / 100,
            y: e.min_vertex.y / 100,
            z: e.min_vertex.z / 100
        }
}), i.expandByPoint(e.max_vertex), i.expandByPoint(e.min_vertex)
})),
i.min.multiplyScalar(.01),
i.max.multiplyScalar(.01);
const n = i.getCenter().multiplyScalar(-1);
return o.forEach((e => {

    e.max_vertex.x = e.max_vertex.x + n.x, e.max_vertex.y = e.max_vertex.y + n.y, e.max_vertex.z = e.max_vertex.z + n.z, e.min_vertex.x = e.min_vertex.x + n.x, e.min_vertex.y = e.min_vertex.y + n.y, e.min_vertex.z = e.min_vertex.z + n.z
})),
o
}
_setTransformFromUserDefine(e, t) {

    let o = 0;
    if (e.curtain_rail  &&  e.curtain_rail.length) {

        const {

            position: i,
            scale: n
        } = e.curtain_rail[0],
    r = this._constructFinalTransInfo(i ? new THREE.Vector3(i.x, i.y, i.z) : new THREE.Vector3(0, 0, 0), n ? new THREE.Vector3(n.x, n.y, n.z) : new THREE.Vector3(1, 1, 1));
    t.set("curtain_rail", {

        index: o++,
        modelTrans: r.modelTrans,
        localTrans: r.localTrans,
        globalTrans: r.globalTrans
    })
}
if (e.curtain_rail_tip_L  &&  e.curtain_rail_tip_L.length) {

    const {

        position: i,
        scale: n
    } = e.curtain_rail_tip_L[0],
r = this._constructFinalTransInfo(i ? new THREE.Vector3(i.x, i.y, i.z) : new THREE.Vector3(0, 0, 0), n ? new THREE.Vector3(n.x, n.y, n.z) : new THREE.Vector3(1, 1, 1));
t.set("curtain_rail_tip_L", {

    index: o++,
    modelTrans: r.modelTrans,
    localTrans: r.localTrans,
    globalTrans: r.globalTrans
})
}
if (e.curtain_rail_tip_R  &&  e.curtain_rail_tip_R.length) {

    const {

        position: i,
        scale: n
    } = e.curtain_rail_tip_R[0],
r = this._constructFinalTransInfo(i ? new THREE.Vector3(i.x, i.y, i.z) : new THREE.Vector3(0, 0, 0), n ? new THREE.Vector3(n.x, n.y, n.z) : new THREE.Vector3(1, 1, 1));
t.set("curtain_rail_tip_R", {

    index: o++,
    modelTrans: r.modelTrans,
    localTrans: r.localTrans,
    globalTrans: r.globalTrans
})
}
e.curtain_screen_glass  &&  e.curtain_screen_glass.length  &&  e.curtain_screen_glass.forEach(((e, i) => {

    const {

        position: n,
        scale: r
    } = e, a = this._constructFinalTransInfo(n ? new THREE.Vector3(n.x, n.y, n.z) : new THREE.Vector3(0, 0, 0), r ? new THREE.Vector3(r.x, r.y, r.z) : new THREE.Vector3(1, 1, 1));
t.set(0   == =  i ? "curtain_screen_glass_L" : "curtain_screen_glass_R", {

    index: o++,
    modelTrans: a.modelTrans,
    localTrans: a.localTrans,
    globalTrans: a.globalTrans
})
})),
e.curtain_side  &&  e.curtain_side.length  &&  e.curtain_side.forEach(((e, i) => {

    const {

        position: n,
        scale: r
    } = e, a = this._constructFinalTransInfo(n ? new THREE.Vector3(n.x, n.y, n.z) : new THREE.Vector3(0, 0, 0), r ? new THREE.Vector3(r.x, r.y, r.z) : new THREE.Vector3(1, 1, 1));
t.set(0   == =  i ? "curtain_side_L" : "curtain_side_R", {

    index: o++,
    modelTrans: a.modelTrans,
    localTrans: a.localTrans,
    globalTrans: a.globalTrans
})
})),
e.curtain_loop  &&  e.curtain_loop.length  &&  e.curtain_loop.forEach(((e, i) => {

    const {

        position: n,
        scale: r
    } = e, a = this._constructFinalTransInfo(n ? new THREE.Vector3(n.x, n.y, n.z) : new THREE.Vector3(0, 0, 0), r ? new THREE.Vector3(r.x, r.y, r.z) : new THREE.Vector3(1, 1, 1));
t.set("curtain_loop_" + i, {

    index: o++,
    modelTrans: a.modelTrans,
    localTrans: a.localTrans,
    globalTrans: a.globalTrans
})
}))
}
getCurtainTransData() {

    const e = this.content,
    t = e.metadata.components,
    o = e.XScale,
    n = e.ZScale,
    r = new Map,
    a = this._boundDataInitial(e);
    let s = 0;
    if (!a) {

        if (e.userDefined  &&  e.userDefined.raas  &&  e.userDefined.raas.dataModel) {

            const t = e.userDefined.raas.dataModel;
            return this._setTransformFromUserDefine(t, r),
            r
        }
    const o = this._constructFinalTransInfo(new THREE.Vector3(0, 0, 0), new THREE.Vector3(1, 1, 1));
    return t.forEach((e => {

        e.includes(i.CurtainComponentEnum.Side)  ||  e.includes(i.CurtainComponentEnum.Screen) ? (r.set(e + "_L", {

            index: s,
            modelTrans: o.modelTrans,
            localTrans: o.localTrans,
            globalTrans: o.globalTrans
        }), s++, r.set(e + "_R", {

        index: s,
        modelTrans: o.modelTrans,
        localTrans: o.localTrans,
        globalTrans: o.globalTrans
    }), s++) : (r.set(e, {

    index: s,
    modelTrans: o.modelTrans,
    localTrans: o.localTrans,
    globalTrans: o.globalTrans
}), s++)
})),
r
}
const l = a.get(i.CurtainComponentEnum.Rail);
if (!l) return r;
const c = a.has(i.CurtainComponentEnum.Screen + "_glass") ? a.get(i.CurtainComponentEnum.Screen + "_glass") : a.get(i.CurtainComponentEnum.Side),
d = (l.max_vertex.y + l.min_vertex.y) / 2 + (c ? (c.max_vertex.y - c.min_vertex.y) / 2 : e.ZLength * e.ZScale / n / 2),
h = (l.max_vertex.x - l.min_vertex.x) / 2,
u = o * (l.max_vertex.x - l.min_vertex.x),
g = [(l.max_vertex.x + l.min_vertex.x) / 2,
    (l.max_vertex.y + l.min_vertex.y) / 2,
    (l.max_vertex.z + l.min_vertex.z) / 2];
return t.forEach((e => {

    const t = a.get(e);
    if (!t) return;
    let c = (t.max_vertex.x - t.min_vertex.x) * (t.max_vertex.y - t.min_vertex.y);
    if (c  *=  100, e.includes(i.CurtainComponentEnum.Side)  ||  e.includes(i.CurtainComponentEnum.Screen)) {

        if (e.includes(i.CurtainComponentEnum.Side)  &&  !this.content.isComponentEnabled(i.CurtainComponentEnum.Side)) return;
        if (e.includes(i.CurtainComponentEnum.Screen)  &&  !this.content.isComponentEnabled(i.CurtainComponentEnum.Screen)) return;
        const a = this._getMirrorPartTrans(t, h, {

            horizonalScale: o,
            verticalScale: n
        }, !0);
    r.set(e + "_L", {

        index: s,
        modelTrans: a.modelTrans,
        localTrans: a.localTrans,
        globalTrans: a.globalTrans,
        boundArea: c
    }), s++;
const l = this._getMirrorPartTrans(t, h, {

    horizonalScale: o,
    verticalScale: n
}, !1);
r.set(e + "_R", {

    index: s,
    modelTrans: l.modelTrans,
    localTrans: l.localTrans,
    globalTrans: l.globalTrans,
    boundArea: c
}), s++
} else if (e.includes(i.CurtainComponentEnum.Loop)) {

if (!this.content.isComponentEnabled(i.CurtainComponentEnum.Loop)) return;
this._getLoopTrans(t, u, d, {

    horizonalScale: o,
    verticalScale: n
}).forEach(((t, o) => {

r.set(e + "_" + o, {

    index: s,
    modelTrans: t.modelTrans,
    localTrans: t.localTrans,
    globalTrans: t.globalTrans,
    boundArea: c
}), s++
}))
} else if (e.includes(i.CurtainComponentEnum.Rail)  &&  !e.includes("tip")) {

if (!this.content.isComponentEnabled(i.CurtainComponentEnum.Rail)) return;
const t = this._getRailTrans({

    horizonalScale: o,
    verticalScale: n
}, d);
r.set(e, {

    index: s,
    modelTrans: t.modelTrans,
    localTrans: t.localTrans,
    globalTrans: t.globalTrans,
    boundArea: c,
    offset: g
}), s++
} else if (e.includes(i.CurtainComponentEnum.RailTips)) {

if (!this.content.isComponentEnabled(i.CurtainComponentEnum.RailTips)) return;
const a = e.includes("L") ? this._getRailTipTrans(t, l, {

    horizonalScale: o,
    verticalScale: n
}, d, !0) : this._getRailTipTrans(t, l, {

horizonalScale: o,
verticalScale: n
}, d, !1);
r.set(e, {

    index: s,
    modelTrans: a.modelTrans,
    localTrans: a.localTrans,
    globalTrans: a.globalTrans,
    boundArea: c,
    offset: g
}), s++
}
})),
r
}
_getLoopTrans(e, t, o, i) {

    const {

        horizonalScale: n,
        verticalScale: r
    } = i,
a = .85 * Math.abs(e.max_vertex.x - e.min_vertex.x);
let s = Math.floor(t / a);
s  <=  0  &&  (s = 1);
let l = 0;
const c = [0,
    0],
d = t / (s * a) / n,
h = [];
if (s % 2  ==  1) {

    const e = d,
    t = 1 / r,
    i = 0,
    n = (1 - 1 / r) * o;
    h.push(this._constructFinalTransInfo(new THREE.Vector3(i, 0, n), new THREE.Vector3(e, 1, t))),
    l++
} else c[0] = c[1] = d * a / 2;
const u = Math.floor(s / 2);
for (let e = l; e < u + l; e++) {

    let t = d,
    i = 1 / r,
    n = c[0] + e * d * a,
    s = (1 - 1 / r) * o;
    h.push(this._constructFinalTransInfo(new THREE.Vector3(n, 0, s), new THREE.Vector3(t, 1, i))),
    t = d,
    i = 1 / r,
    n = -(c[0] + e * d * a),
    s = (1 - 1 / r) * o,
    h.push(this._constructFinalTransInfo(new THREE.Vector3(n, 0, s), new THREE.Vector3(t, 1, i)))
}
return h
}
_constructFinalTransInfo(e, t) {

    const o = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(this.content),
    i = new THREE.Vector3,
    n = new THREE.Quaternion,
    r = new THREE.Vector3;
    o.decompose(i, n, r);
    const a = (new THREE.Matrix4).identity().multiply((new THREE.Matrix4).makeTranslation(e.x, e.y, e.z)).multiply((new THREE.Matrix4).makeScale(t.x, t.y, t.z)),
    s = new THREE.Vector3,
    l = new THREE.Quaternion,
    c = new THREE.Vector3;
    a.decompose(s, l, c);
    const d = o.multiply(a),
    h = new THREE.Vector3,
    u = new THREE.Quaternion,
    g = new THREE.Vector3;
    return d.decompose(h, u, g),
    {

        modelTrans: {

            pos: i,
            qut: n,
            scl: r
        },
    localTrans: {

        pos: s,
        qut: l,
        scl: c
    },
globalTrans: {

    pos: h,
    qut: u,
    scl: g
}
}
}
_getRailTipTrans(e, t, o, i, n) {

    const {

        horizonalScale: r,
        verticalScale: a
    } = o,
s = n ? Math.abs(e.min_vertex.x - t.max_vertex.x) : Math.abs(e.max_vertex.x - t.min_vertex.x);
let l = 0;
l = n ? Math.abs(s) < .001 ? -e.min_vertex.x : -e.max_vertex.x : Math.abs(s) < .001 ? e.max_vertex.x : e.min_vertex.x;
const c = n ? l * (1 / r - 1) : l * (1 - 1 / r),
d = (1 - 1 / a) * i,
h = 1 / r,
u = 1 / a;
return this._constructFinalTransInfo(new THREE.Vector3(c, 0, d), new THREE.Vector3(h, 1, u))
}
_getRailTrans(e, t) {

    const {

        verticalScale: o
    } = e,
i = 1 / o,
n = (1 - 1 / o) * t;
return this._constructFinalTransInfo(new THREE.Vector3(0, 0, n), new THREE.Vector3(1, 1, i))
}
_getMirrorPartTrans(e, t, o, i) {

    const {

        horizonalScale: n
    } = o,
r = Math.abs(e.max_vertex.x - e.min_vertex.x);
let a = i ? -t * (1 / n - 1) : t * (1 / n - 1);
const s = i ? Math.sign(-1) / n : Math.sign(1) / n;
return t * n * 2 < r  &&  (a = t / (2 * n)),
this._constructFinalTransInfo(new THREE.Vector3(a, 0, 0), new THREE.Vector3(s, 1, 1))
}
}
}
