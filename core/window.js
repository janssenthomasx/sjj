/**
 * Module: Window
 * Original ID: 72537
 * Exports: Window
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Window = void 0;
const i = o(94331),
n = o(87861);
class r extends i.ParametricModel {

    constructor(e, t, o, i) {

        super(e, t, o, i)
    }
onUpdate() {

    super.onUpdate();
    const e = this.entity.parameters,
    t = new THREE.Vector3(e.from.x, e.from.y, e.elevation),
    o = new THREE.Vector3(e.to.x, e.to.y, e.elevation),
    i = new THREE.Vector3(e.outerFrom.x, e.outerFrom.y, e.elevation),
    n = new THREE.Vector3(e.outerTo.x, e.outerTo.y, e.elevation),
    r = t.clone().add(i).multiplyScalar(.5),
    a = o.clone().add(n).multiplyScalar(.5),
    s = e.frame,
    l = e.height,
    c = s.width,
    d = s.thickness,
    h = function (t, o, i) {

        const n = (new THREE.Vector3).subVectors(i, o),
        r = new THREE.Ray(o, n.clone().normalize()).at(t.x);
        return r.z = t.y + e.elevation,
        r
    },
u = [],
g = s.defaultWidth,
p = s.defaultHeight,
f = (new THREE.Vector3).subVectors(o, t).length();
if (s.equalparts  &&  0  ! ==   s.paths.length) {

    const e = s.frameNumber,
    i = s.paths[0],
    n = i.path,
    g = i.affectedFixedHeight  ||  0,
    m = (l - g) / (p - g),
    y = Math.floor(1e3 * f / e) / 1e3;
    n[2].x = y,
    n[3].x = y;
    for (let s = 0; s < e; ++s) {

        const l = 0   == =  s ? new THREE.Vector2(0, 0) : new THREE.Vector2(y * s, 0),
        g = i.heightFixed  ||  !1,
        p = [l],
        _ = [h(l, t, o)],
        C = [h(l, r, a)];
        if (s   == =  e - 1) {

            const e = n[1].y - n[0].y,
            i = g ? l.y + e : l.y + e * m;
            let s = new THREE.Vector2(l.x, i);
            p.push(s),
            _.push(h(s, t, o)),
            C.push(h(s, r, a)),
            s = new THREE.Vector2(n[0].x + f, i),
            p.push(s),
            _.push(h(s, t, o)),
            C.push(h(s, r, a)),
            s = new THREE.Vector2(n[0].x + f, l.y),
            p.push(s),
            _.push(h(s, t, o)),
            C.push(h(s, r, a))
        } else
    for (let e = 1; e < n.length; ++e) {

        const i = n[e].x - n[0].x,
        s = n[e].y - n[0].y,
        c = g ? l.y + s : l.y + s * m,
        d = new THREE.Vector2(l.x + i, c);
        p.push(d),
        _.push(h(d, t, o)),
        C.push(h(d, r, a))
    }
if (p.push(p[0]), _.push(_[0]), C.push(C[0]), u.push(p), _.length > 2) {

    const e = THREE.ShapeUtils.isClockWise(p) ? (new THREE.Plane).setFromCoplanarPoints(_[2], _[1], _[0]) : (new THREE.Plane).setFromCoplanarPoints(_[0], _[1], _[2]),
    t = (new THREE.Plane).setFromNormalAndCoplanarPoint(e.normal.clone().negate(), C[0]);
    this._webCADDocument.addPath({

        xRay: (new THREE.Vector3).subVectors(_[1], _[0]),
        plane: e,
        paths: [_],
        customData: {

            isSnappingPlane: !0
        }
}),
this._webCADDocument.addPath({

    xRay: (new THREE.Vector3).subVectors(C[1], C[0]),
    plane: t,
    paths: [C]
});
const o = {

    profile: i.profile,
    profileSizeX: c / 2,
    profileSizeY: d / 2,
    yRayAsNormalDirection: !0
};
this._webCADDocument.addMolding(HSCore.Util.String.randomGUID(), [_], [_], {

    data: o
}, 1, 0, !0)
}
}
} else if (0   == =  s.paths.length) {

const e = [{

        x: 0,
        y: 0
    },
{

    x: 0,
    y: 1
},
{

    x: 1,
    y: 1
},
{

    x: 1,
    y: 0
},
{

    x: 0,
    y: 0
}],
i = f / g,
n = l / p,
s = e.map((function (e) {

    return h(new THREE.Vector2(e.x * i, e.y * n), t, o)
}), this),
c = e.map((function (e) {

    return h(new THREE.Vector2(e.x * i, e.y * n), r, a)
}), this);
this._webCADDocument.addPath({

    xRay: (new THREE.Vector3).subVectors(s[1], s[0]),
    plane: (new THREE.Plane).setFromCoplanarPoints(s[2], s[1], s[0]),
    paths: [s],
    customData: {

        isSnappingPlane: !0
    }
}),
this._webCADDocument.addPath({

    xRay: (new THREE.Vector3).subVectors(c[1], c[0]),
    plane: (new THREE.Plane).setFromCoplanarPoints(c[0], c[1], c[2]),
    paths: [c]
})
} else
for (let e = 0; e < s.paths.length; ++e) {

    const i = function (e, t) {

        if (t)
        for (let o = 0; o < t.length; ++o)
        if (HSCore.Util.Math.isSamePoint(t[o], e)) return o;
        return -1
    },
n = s.paths[e],
m = n.path,
y = n.affectedFixedWidth  ||  0,
_ = n.affectedFixedHeight  ||  0,
C = (f - y) / (g - y),
S = (l - _) / (p - _),
P = void 0  ! ==   n.lastConnected ? u[n.lastConnected] : void 0,
E = P ? P[i(m[0], s.paths[n.lastConnected].path)] : new THREE.Vector2(0, 0),
M = [E],
v = [h(E, t, o)],
b = [h(E, r, a)],
T = n.widthFixed  ||  !1,
x = n.heightFixed  ||  !1;
for (let e = 1; e < m.length; ++e) {

    const i = m[e].x - m[0].x,
    n = m[e].y - m[0].y,
    s = T ? E.x + i : E.x + i * C,
    l = x ? E.y + n : E.y + n * S,
    c = new THREE.Vector2(s, l);
    M.push(c),
    v.push(h(c, t, o)),
    b.push(h(c, r, a))
}
if (M.push(M[0]), v.push(v[0]), b.push(b[0]), u.push(M), v.length > 2) {

    const e = THREE.ShapeUtils.isClockWise(M) ? (new THREE.Plane).setFromCoplanarPoints(v[2], v[1], v[0]) : (new THREE.Plane).setFromCoplanarPoints(v[0], v[1], v[2]),
    t = (new THREE.Plane).setFromNormalAndCoplanarPoint(e.normal.clone().negate(), b[0]);
    this._webCADDocument.addPath({

        xRay: (new THREE.Vector3).subVectors(v[1], v[0]),
        plane: e,
        paths: [v],
        customData: {

            isSnappingPlane: !0
        }
}),
this._webCADDocument.addPath({

    xRay: (new THREE.Vector3).subVectors(b[1], b[0]),
    plane: t,
    paths: [b]
});
const o = {

    profile: n.profile,
    profileSizeX: c / 2,
    profileSizeY: d / 2,
    yRayAsNormalDirection: !0
};
this._webCADDocument.addMolding(HSCore.Util.String.randomGUID(), [v], [v], {

    data: o
}, 1, 0, !0)
}
}
const m = s.boundingProfile,
y = s.boundingPath,
_ = (new THREE.Vector3).subVectors(n, i).length() / g,
C = l / p,
S = [];
y.forEach((function (t) {

    S.push(h(new THREE.Vector2(t.x * _, t.y * C), i, e.outerTo))
}));
const P = {

    profile: m,
    profileSizeX: c,
    profileSizeY: d,
    yRayAsNormalDirection: !0
};
this._webCADDocument.addPath({

    xRay: (new THREE.Vector3).subVectors(S[1], S[0]),
    plane: (new THREE.Plane).setFromCoplanarPoints(S[0], S[1], S[2]),
    paths: [S],
    customData: {

        isPlaceHolder: !0
    }
}),
s.boundingMoldings ? s.boundingMoldings.forEach((e => {

    const t = e.map((function (e) {

        return S[e]
    }));
this._webCADDocument.addMolding(HSCore.Util.String.randomGUID(), [t], [t], {

    data: P
}, 1, 0, !0)
})) : this._webCADDocument.addMolding(HSCore.Util.String.randomGUID(), [S], [S], {

data: P
}, 1, 0, !0)
}
_createGraphicsDataFromMeshes(e, t, o, i, r) {

    return (e = e  ||  []).reduce((function (e, a) {

        if (a.customData  &&  a.customData.isPlaceHolder) return e;
        const s = a.meshKey;
        let l;
        if (2   == =  s.split("/").length ? l = t : 3   == =  s.split("/").length  &&  (l = o), l) {

            let t = n.Util.getMaterialObject(l);
            const o = n.Util.getFgiMeshDef(a);
            e.meshDefs.push(o);
            const c = n.Util.getUvTransformCommon(a, l);
            t = n.Util.getMaterialObject(l), c  &&  (t.diffuseMapUvTransform = c.diffuseMapUvTransform, t.normalMapUvTransform = c.normalMapUvTransform), 2   == =  s.split("/").length  &&  (t.opacity = .5), e.objects.push(Object.assign({

                graphicsPath: i.entityId + "/" + a.meshKey,
                mesh: a.meshKey,
                material: t,
                customAttrs: {

                    roomType: r ? (r.roomType  ||  "none") + "-" + r.id : "none",
                    roomArea: r ? HSCore.Util.Room.getArea(r) : 0,
                    type: "BayWindow"
                }
        }, i))
}
return e
}), {

meshDefs: [],
objects: []
})
}
toGraphicsDataAsync() {

    const e = this.entity;
    let t = e.getHost();
    const o = e.parameters.window.materialData,
    i = e.parameters.frame.materialData,
    n = Object.values(this.entity.parents)[0];
    n  &&  n.getHost  &&  (t = n.getHost());
    const r = {

        entityId: e.id,
        type: HSConstants.GraphicsObjectType.Mesh,
        visible: e.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  ||  t  &&  t.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)
    };
return this._webCADDocument.getGraphicsDataAsync({

    isDuringFastComputation: !0,
    sortSmoothPaths: !1
}).then((e => (e = e  ||  [], this._createGraphicsDataFromMeshes(e, o, i, r, void 0)))).catch((e => ({

meshDefs: [],
objects: []
})))
}
toGraphicsData() {

    const e = this.entity;
    let t = e.getHost();
    const o = e.parameters.window.materialData,
    i = e.parameters.frame.materialData,
    n = Object.values(this.entity.parents)[0];
    n  &&  n.getHost  &&  (t = n.getHost());
    const r = {

        entityId: e.id,
        type: HSConstants.GraphicsObjectType.Mesh,
        visible: e.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)  ||  t  &&  t.isFlagOff(HSCore.Model.EntityFlagEnum.hidden)
    },
a = this._webCADDocument.getGraphicsData({

    isDuringFastComputation: !0,
    sortSmoothPaths: !1
});
return this._createGraphicsDataFromMeshes(a, o, i, r, void 0)
}
}
t.Window = r
}
