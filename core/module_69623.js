/**
 * Module: module_69623
 * Original ID: 69623
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        PAssemblyPath: () => f
    }),
o(68396),
o(4155),
o(60537),
o(26551),
o(4676),
o(61227),
o(86352),
o(4968),
o(2121),
o(38776);
var i = o(41861);
const n = ["backsplash",
    "noDripEdge",
    "topline",
    "toekick"],
r = ["backsplash",
    "noDripEdge",
    "topline",
    "toekick"],
a = [HSCatalog.ContentTypeEnum.CabinetDoor,
    HSCatalog.ContentTypeEnum.DrawerDoor,
    HSCatalog.ContentTypeEnum.CabinetDrawer,
    HSCatalog.ContentTypeEnum.CabinetFlipDoor],
s = a,
l = ["id_door",
    "id_drawer"];

function c(e, t, o, n, r) {

    if (!Array.isArray(e)  ||  Number.isNaN(o)  ||  Number.isNaN(t)) return i.Logger.console.assert(!1, "The input parameter is incorrect"),
    [];
    if (Number.isNaN(n.x)  ||  Number.isNaN(n.y)  ||  Number.isNaN(r.x)  ||  Number.isNaN(r.y)) return i.Logger.console.assert(!1, "The input parameter is incorrect"),
    [];
    const a = [],
    s = HSCore.Util.Math.nearlyEquals(n.x, r.x),
    l = e.map((e => HSCore.Util.Math.getPerpendicularIntersect(e, n, r)));
    let c = -1,
    d = -1,
    h = null,
    u = null;

    function g(e) {

        return s ? e.y : e.x
    }
if (l.forEach(((e, t) => {

    !e  ||  Number.isNaN(e.x)  ||  Number.isNaN(e.y) ? i.Logger.console.assert(!1, "The point is incorret") : ((null   == =  h  ||  h > g(e))  &&  (h = g(e), c = t), (null   == =  u  ||  u < g(e))  &&  (u = g(e), d = t))
})), c < d)
for (let e = c; e  <=  d; e++) a.push(l[e]);
else {

    for (let e = c; e < l.length; e++) a.push(l[e]);
    for (let e = 0; e  <=  d; e++) a.push(l[e])
}
const p = [];
for (let e = 0; e < a.length - 1; e++) p.push([{

        x: a[e].x,
        y: a[e].y,
        z: t
    }, {

    x: a[e + 1].x,
    y: a[e + 1].y,
    z: t
}, {

x: a[e + 1].x,
y: a[e + 1].y,
z: o
}, {

x: a[e].x,
y: a[e].y,
z: o
}]);
return p
}

function d(e, t) {

    function o(e) {

        return e.map((e => ({

            x: e.x + t.x,
            y: e.y + t.y,
            z: e.z + t.z
        })))
}
return Array.isArray(e) ? 0   == =  e.length ? [] : Array.isArray(e[0]) ? e.map((e => o(e))) : o(e) : (i.Logger.console.assert(fasle, "parameter is incorrect"), [])
}

function h(e, t) {

    return !!e  &&  (!e.localId  ||  "drawerassembly"  ! ==   e.localId.toLowerCase())  &&  (!(!e.contentType  ||  !e.contentType.isTypeOf(a))  ||  (e instanceof HSCore.Model.PContent  &&  e._content ? e._content instanceof HSCore.Model.PAssembly  ||  e._content.contentType.isTypeOf(a) : !(e instanceof HSCore.Model.PExtruding  &&  e.localId  &&  -1  ! ==   e.localId.toLowerCase().indexOf("id_shelfboard")  ||  (e instanceof HSCore.Model.PBox  &&  e.localId  &&  HSCore.Model.PAssemblyViewTypeEnum.Front, 0))))
}

function u(e) {

    let t = [];
    return e.forEach((e => {

        Array.isArray(e) ? t = t.concat(e) : t.push(e)
    })),
t
}

function g(e, t) {

    let o;
    const i = e + "_opening=",
    n = t.find((e => {

        const t = e.equation.toLowerCase().split(" ").join(""),
        o = i.toLowerCase();
        if (-1  ! ==   t.indexOf(o)) return t.substr(i.length, 1)
    }));
return n  &&  (o = n.equation.toLowerCase().split(" ").join("").substr(i.length, 1), o = Object.entries(HSCore.Model.PAssemblyRotationEnum).find((e => {

    if (e[1]   == =  o) return e[0]
}))),
o ? o[0] : void 0
}

function p(e, t) {

    let o = t;
    Array.isArray(t[0])  ||  (o = [t]);
    const i = {

        id: e.localId,
        type: e.Class,
        paths: o
    };
if (e instanceof HSCore.Model.PContent  &&  e._content  &&  e._content.contentType.isTypeOf(s)) {

    const t = e.getUniqueParent();
    if (t instanceof HSCore.Model.PAssembly  &&  t.metadata  &&  t.metadata.userFreeData  &&  t.metadata.userFreeData.defaultValues) {

        const o = t.metadata.userFreeData.defaultValues,
        n = e.localId;
        i.opening = g(n, o)
    }
}
return i
}
const f = {

    getFrontView(e, t, o) {

        if (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CustomizedCabinet)) {

            const i = f.getFrontViewHelper(e, t, o, {

                x: 0,
                y: 0
            }, !1),
        n = [];
        let r = [];
        const a = [];
        i.forEach((e => {

            l.find((t => -1  ! ==   e.id.toLowerCase().indexOf(t))) ? a.push(e) : 0   == =  n.length ? (n.push(e.paths[0]), e.paths.length > 1  &&  (r = r.concat(e.paths.slice(1, e.paths.length - 1)))) : r = r.concat(e.paths)
        }));
    const s = {

        operation: HSCore.Util.Collision.ClipType.union
    },
d = HSCore.Util.Collision.ClipPolygon(n, r, s);
let h = [];
return d.forEach((i => {

    h = h.concat(c(i, e.z, e.z + e.ZLength, t, o))
})),
[{

        id: "outline",
        type: "union",
        paths: h
    },
...a]
}
return f.getFrontViewHelper(e, t, o, {

    x: 0,
    y: 0
}, !0)
},
getFrontViewHelper(e, t, o) {

    let r = arguments.length > 3  &&  void 0  ! ==   arguments[3] ? arguments[3] : {

        x: 0,
        y: 0
    },
a = arguments.length > 4  &&  void 0  ! ==   arguments[4]  &&  arguments[4];
i.Logger.console.assert(e instanceof HSCore.Model.PAssembly, "input should be a passembly"),
e.refreshBoundInternal(),
t  ||  (t = e.outline[2]),
o  ||  (o = e.outline[3]);
const s = e,
f = function (e, t) {

    e.forEach((e => {

        e.x  *=  s.XScale, e.y  *=  s.YScale;
        const o = HSCore.Util.Math.rotatePointCW({

            x: 0,
            y: 0
        }, e, t  ||  s.ZRotation);
    e.x = o.x + r.x, e.y = o.y + r.y
}))
},
m = e.getTopPAssembly(),
y = function (e) {

    let i = [];
    return e.forEachChild((u => {

        if (h(u, HSCore.Model.PAssemblyViewTypeEnum.Front))
        if (u instanceof HSCore.Model.PExtruding) {

            const e = u.getPaths();
            e.forEach((e => {

                f(e)
            }));
        let n = e;
        const r = n[0][0].z + m.z,
        s = r + u.height;
        n = n[0], n = d(n, m), a  &&  (n = c(n, r, s, t, o)), i.push(p(u, n))
    } else if (u instanceof HSCore.Model.PBox) {

    let e = [{

            x: u.x + -u.XLength / 2,
            y: u.y + -u.YLength / 2
        }, {

        x: u.x + u.XLength / 2,
        y: u.y + -u.YLength / 2
    }, {

    x: u.x + u.XLength / 2,
    y: u.y + u.YLength / 2
}, {

x: u.x + -u.XLength / 2,
y: u.y + u.YLength / 2
}];
f(e);
const n = u.z + m.z,
r = n + u.ZLength;
e = d(e, m), a  &&  (e = c(e, n, r, t, o)), i.push(p(u, e))
} else if (u instanceof HSCore.Model.PContent  &&  u.isContentValid())
if (u._content instanceof HSCore.Model.PAssembly) {

    const e = y(u);
    i = i.concat(e)
} else {

let e = u.XLength,
n = u.YLength;
HSCore.Util.Math.nearlyEquals(u.YRotation, 0)  ||  HSCore.Util.Math.nearlyEquals(u.YRotation, 180) ? HSCore.Util.Math.nearlyEquals(u.ZRotation, 0)  ||  HSCore.Util.Math.nearlyEquals(u.ZRotation, 180) ? (e = u.XLength, n = u.YLength) : (HSCore.Util.Math.nearlyEquals(u.ZRotation, 90)  ||  HSCore.Util.Math.nearlyEquals(u.ZRotation, 270))  &&  (e = u.YLength, n = u.XLength) : (HSCore.Util.Math.nearlyEquals(u.YRotation, 90)  ||  HSCore.Util.Math.nearlyEquals(u.YRotation, 270))  &&  (HSCore.Util.Math.nearlyEquals(u.ZRotation, 0)  ||  HSCore.Util.Math.nearlyEquals(u.ZRotation, 180) ? (e = u.ZLength, n = u.YLength) : (HSCore.Util.Math.nearlyEquals(u.ZRotation, 90)  ||  HSCore.Util.Math.nearlyEquals(u.ZRotation, 270))  &&  (e = u.YLength, n = u.ZLength)), path = [{

        x: u.x + -e / 2,
        y: u.y + -n / 2
    }, {

    x: u.x + e / 2,
    y: u.y + -n / 2
}, {

x: u.x + e / 2,
y: u.y + n / 2
}, {

x: u.x + -e / 2,
y: u.y + n / 2
}], f(path);
const r = u.z + m.z,
a = r + u.ZLength;
path = d(path, m), path = c(path, r, a, t, o), i.push(p(u, path))
}
else if (u instanceof HSCore.Model.PAssembly) {

    const n = e;
    let a = u.x - s.x + r.x,
    h = u.y - s.y + r.y;
    if (n instanceof HSCore.Model.PContent ? (a = n.x, h = n.y) : (a = u.x, h = u.y), u.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamDrawer)) {

        let e;
        u.forEachChild((t => {

            t instanceof HSCore.Model.PAssembly  &&  t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamSwingDoor)  &&  t.forEachChild((t => {

                t instanceof HSCore.Model.PAssembly  &&  t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamSwingDoorLeaf)  &&  (e = t)
            }))
    })), e  ||  (e = u);
let n = [{

        x: u.x + -e.XLength / 2,
        y: u.y + -e.YLength / 2
    }, {

    x: u.x + e.XLength / 2,
    y: u.y + -e.YLength / 2
}, {

x: u.x + e.XLength / 2,
y: u.y + e.YLength / 2
}, {

x: u.x + -e.XLength / 2,
y: u.y + e.YLength / 2
}];
f(n);
const r = u.z + m.z,
a = r + u.ZLength;
n = d(n, m), n = c(n, r, a, t, o), i.push({

    id: "id_drawer",
    type: u.Class,
    paths: n,
    opening: "Pull"
})
} else u.metadata  &&  "doorAssembly"   == =  u.metadata.localId  &&  u.forEachChild((e => {

if (e instanceof HSCore.Model.PContent  &&  l.find((t => -1  ! ==   e.localId.toLowerCase().indexOf(t)))) {

    let r = [{

            x: -e.XLength / 2,
            y: -e.YLength / 2
        }, {

        x: e.XLength / 2,
        y: -e.YLength / 2
    }, {

    x: e.XLength / 2,
    y: e.YLength / 2
}, {

x: -e.XLength / 2,
y: e.YLength / 2
}];
f(r, e.ZRotation + u.ZRotation + n.ZRotation);
const l = u.z + e.z + m.z,
p = l + e.ZLength;
r = d(r, {

    x: e.x + u.x + a,
    y: e.y + u.y + h
}), r.forEach((e => {

e.x  *=  s.XScale, e.y  *=  s.YScale;
const t = HSCore.Util.Math.rotatePointCW({

    x: 0,
    y: 0
}, e, m.ZRotation);
e.x = t.x + m.x, e.y = t.y + m.y
})), r = c(r, l, p, t, o), i.push({

id: e.localId,
type: e.Class,
paths: r,
opening: g(e.localId, u.metadata.userFreeData.defaultValues)
})
}
}))
} else if (u instanceof HSCore.Model.PMolding) {

let e = u.getPaths();
if (Array.isArray(e)  &&  e.length > 0  &&  n.includes(u.localId)) {

    Array.isArray(e[0])  &&  (e = e[0]);
    const n = e[0].z + m.z,
    r = n + u.YSize;
    f(e);
    let a = d(e, m);
    a = c(a, n, r, t, o), i.push(p(u, a))
}
}
})),
u(i)
};
return y(e)
},
getTopView(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : {

        x: 0,
        y: 0
    };
const o = e,
n = function (e) {

    e.forEach((e => {

        e.x  *=  o.XScale, e.y  *=  o.YScale;
        const i = HSCore.Util.Math.rotatePointCW({

            x: 0,
            y: 0
        }, e, o.ZRotation);
    e.x = i.x + t.x, e.y = i.y + t.y
}))
},
a = function (e) {

    let s = [];
    return e.forEachChild((l => {

        if (h(l, HSCore.Model.PAssemblyViewTypeEnum.Top))
        if (l instanceof HSCore.Model.PExtruding) {

            const e = l.getPaths();
            e.forEach((e => {

                n(e)
            })), s.push(p(l, e))
    } else if (l instanceof HSCore.Model.PBox) {

    const e = [{

            x: l.x + -l.XLength / 2,
            y: l.y + -l.YLength / 2
        }, {

        x: l.x + l.XLength / 2,
        y: l.y + -l.YLength / 2
    }, {

    x: l.x + l.XLength / 2,
    y: l.y + l.YLength / 2
}, {

x: l.x + -l.XLength / 2,
y: l.y + l.YLength / 2
}];
n(e), s.push(p(l, e))
} else if (l instanceof HSCore.Model.PContent  &&  l.isContentValid())
if (l._content instanceof HSCore.Model.PAssembly) {

    const e = a(l);
    i.Logger.console.assert(1   == =  e.length), s = s.concat(e[0].paths)
} else {

let e = l.XLength,
t = l.YLength;
HSCore.Util.Math.nearlyEquals(l.YRotation, 0)  ||  HSCore.Util.Math.nearlyEquals(l.YRotation, 180) ? HSCore.Util.Math.nearlyEquals(l.ZRotation, 0)  ||  HSCore.Util.Math.nearlyEquals(l.ZRotation, 180) ? (e = l.XLength, t = l.YLength) : (HSCore.Util.Math.nearlyEquals(l.ZRotation, 90)  ||  HSCore.Util.Math.nearlyEquals(l.ZRotation, 270))  &&  (e = l.YLength, t = l.XLength) : (HSCore.Util.Math.nearlyEquals(l.YRotation, 90)  ||  HSCore.Util.Math.nearlyEquals(l.YRotation, 270))  &&  (HSCore.Util.Math.nearlyEquals(l.ZRotation, 0)  ||  HSCore.Util.Math.nearlyEquals(l.ZRotation, 180) ? (e = l.ZLength, t = l.YLength) : (HSCore.Util.Math.nearlyEquals(l.ZRotation, 90)  ||  HSCore.Util.Math.nearlyEquals(l.ZRotation, 270))  &&  (e = l.YLength, t = l.ZLength));
const o = [{

        x: l.x + -e / 2,
        y: l.y + -t / 2
    }, {

    x: l.x + e / 2,
    y: l.y + -t / 2
}, {

x: l.x + e / 2,
y: l.y + t / 2
}, {

x: l.x + -e / 2,
y: l.y + t / 2
}];
n(o), s.push(p(l, o))
}
else if (l instanceof HSCore.Model.PAssembly) {

    const i = e;
    let r = l.x - o.x + t.x,
    a = l.y - o.y + t.y;
    if (i instanceof HSCore.Model.PContent ? (r = i.x, a = i.y) : (r = l.x, a = l.y), l.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamDrawer)) {

        let e;
        l.forEachChild((t => {

            t instanceof HSCore.Model.PAssembly  &&  t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamSwingDoor)  &&  (r  +=  t.x, a  +=  t.y, t.forEachChild((t => {

                t instanceof HSCore.Model.PAssembly  &&  t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ParamSwingDoorLeaf)  &&  (e = t)
            })))
    })), e  ||  (e = l);
const t = [{

        x: r + -e.XLength / 2,
        y: a + -e.YLength / 2
    }, {

    x: r + e.XLength / 2,
    y: a + -e.YLength / 2
}, {

x: r + e.XLength / 2,
y: a + e.YLength / 2
}, {

x: r + -e.XLength / 2,
y: a + e.YLength / 2
}];
n(t), s.push({

    id: "id_drawer",
    type: l.Class,
    paths: [t],
    opening: "Pull"
})
} else {

const e = f.getTopView(l, {

    x: r,
    y: a
});
e.forEach((e => {

    Array.isArray(e.paths) ? e.paths.forEach((e => {

        n(e)
    })) : n(e)
})), s.push(p(l, e))
}
} else if (l instanceof HSCore.Model.PMolding) {

let e = l.getPaths();
Array.isArray(e)  &&  e.length > 0  &&  r.includes(l.localId)  &&  (e = Array.isArray(e[0]) ? e[0] : [e[0]], HSCore.Util.Math.isClockwise(e)  &&  e.reverse(), n(e), e = function (e, t) {

    if (!Array.isArray(e)  ||  e.length < 2) return;
    let o = [];
    const i = new THREE.Vector2,
    n = new THREE.Vector2(e[e.length - 1].x - e[0].x, e[e.length - 1].y - e[0].y);
    let r = -Math.PI / 2;
    if (2   == =  e.length) {

        const i = e[0],
        a = e[1],
        s = new THREE.Vector2(a.x - i.x, a.y - i.y);
        s.normalize().multiplyScalar(t).rotateAround(new THREE.Vector2(0, 0), r), n.dot(s) > 0  &&  (r = Math.PI / 2, s.negate());
        const l = new THREE.Vector2;
        l.copy(s).add(new THREE.Vector2(i.x, i.y));
        const c = new THREE.Vector2;
        return c.copy(s).add(new THREE.Vector2(a.x, a.y)), o.push(c), o.push(l), o.push(e[0]), e.concat(o)
    }
let a = !1;
const s = HSCore.Util.Math.nearlyEquals(e[0].x, e[e.length - 1].x)  &&  HSCore.Util.Math.nearlyEquals(e[0].x, e[e.length - 1].y);
for (let l = 0; l < e.length; l++) {

    const c = e[l];
    let d;
    if (l   == =  e.length - 1) {

        if (!s) break;
        d = e[1]
    } else d = e[l + 1];
const h = new THREE.Vector2(d.x - c.x, d.y - c.y);
h.normalize().multiplyScalar(t).rotateAround(new THREE.Vector2(0, 0), r), a  ||  (n.dot(h) > 0  &&  (r = Math.PI / 2, h.negate()), a = !0);
let u = new THREE.Vector2;
if (u.copy(h).add(new THREE.Vector2(c.x, c.y)), o.length > 0  &&  HSCore.Util.Math.nearlyEquals(h.dot(i), 0)  &&  (o.pop(), u = h.clone().add(i).add(new THREE.Vector2(c.x, c.y))), o.push(u), s  &&  l   == =  e.length - 1) {

    o.shift(), o.unshift(u);
    break
}
const g = new THREE.Vector2;
g.copy(h).add(new THREE.Vector2(d.x, d.y)), o.push(g), i.copy(h)
}
return s  ||  (o = e.concat(o.reverse())), o
}(e, l.XSize), s.push(p(l, e)))
}
})),
u(s)
};
return a(e)
},
getPosition(e) {

    if (!e  ||  !e.metadata) return {

        x: 0,
        y: 0,
        z: 0
    };
const t = [HSCatalog.ContentTypeEnum.BaseMolding,
    HSCatalog.ContentTypeEnum.CrownMolding],
o = [HSCatalog.ContentTypeEnum.Countertop];

function i(e) {

    let t,
    o,
    i,
    n,
    r;
    return e.forEach((e => {

        e.forEach((e => {

            void 0   == =  t  &&  (t = e.x), void 0   == =  i  &&  (i = e.x), void 0   == =  o  &&  (o = e.y), void 0   == =  n  &&  (n = e.y), void 0   == =  r  &&  (r = e.z), e.x > i ? i = e.x : e.x < t  &&  (t = e.x), e.y > n ? n = e.y : e.y < o  &&  (o = e.y), e.z < r  &&  (r = e.z)
        }))
})),
{

    x: (t + i) / 2,
    y: (o + n) / 2,
    z: r
}
}
let n = [];
return e.metadata.contentType.isTypeOf(t) ? (e.forEachChild((e => {

    e instanceof HSCore.Model.PMolding  &&  (n = n.concat(e.paths))
})), i(n)) : e.metadata.contentType.isTypeOf(o) ? (e.forEachChild((e => {

if (e instanceof HSCore.Model.PMolding) n = n.concat(e.paths);
else if (e instanceof HSCore.Model.PExtruding) {

    const t = e.paths.map((e => e.children));
    n = n.concat(t)
}
})), i(n)) : {

x: e.x,
y: e.y
}
}
}
}
