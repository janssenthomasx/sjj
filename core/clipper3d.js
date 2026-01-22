/**
 * Module: Clipper3D
 * Original ID: 90687
 * Exports: Clipper3D
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.Clipper3D = void 0;
const i = o(4061),
n = o(81711),
r = o(55256),
a = o(62372),
s = o(41861);
var l,
c;
! function (e) {

    e[e.union = 0] = "union",
    e[e.intersect = 1] = "intersect",
    e[e.difference = 2] = "difference",
    e[e.xor = 3] = "xor",
    e[e.split = 4] = "split"
}(l  ||  (l = {
})),
function (e) {

    e.Union = "union",
    e.Inter = "inter",
    e.Diff = "diff"
}(c  ||  (c = {
}));
class d {

    static _log(e, t, o, i, n) {

        a.BuilderUtil.logError("HSCore.Clipper3d", "3dbool", e, "3dbool", {

            description: n,
            shell1: t,
            shell2: o,
            type: i
        })
}
static clip2(e, t, o, n = !1) {

    let r;
    switch (d.array.length = 0, o) {

        case i.ClipMode.Diff:
        r = d.clipDiff(e, t, n);
        break;
        case i.ClipMode.Inter:
        r = d.clipInter(e, t, n);
        break;
        case i.ClipMode.Union:
        r = d.clipUnion(e, t, n);
        break;
        case i.ClipMode.Xor:
        r = d.clipXor(e, t, n);
        break;
        default:
        throw new Error("")
    }
return r.bodies.length ? {

    bodys: [r.bodies],
    originalFace: r.oldFace
} : {

bodys: [],
originalFace: r.oldFace
}
}
static clipDiff(e, t, o) {

    const i = [],
    r = [];
    for (let a = 0; a < e.length; ++a) {

        let h,
        u = e[a];
        for (let e = 0; e < t.length; ++e) {

            let a;
            try {

                a = n.alg.BodyEdit.boolean(u.clone(), t[e].clone(), l.difference, o);
                for (const e of a.bodies)
                if (!e.isTopoValid()) throw new Error("捕捉到捕捉到捕捉到捕捉到捕捉到捕捉到捕捉到")
            } catch (i) {

            const r = u.clone(),
            c = t[e].clone();
            n.alg.BodyEdit.aligningForArchitecture(r, c);
            try {

                a = n.alg.BodyEdit.boolean(r, c, l.difference, o)
            } catch (o) {

            throw s.Logger.console.error(i),
            d._logWhenValid(i, u, t[e], "diffdiffdiffdiffdiffdiffdiffdiff"),
            new Error("diffdiffdiffdiffdiffdiffdiffdiff")
        }
}
if (0   == =  a.bodies.length) {

    u = void 0;
    break
}
if (1  ! ==   a.bodies.length) {

    const n = t.slice(e + 1),
    s = this.clipDiff(a.bodies, n, o),
    l = [],
    c = new Set;
    a.bodies.forEach((e => e.getFaces().forEach((e => {

        c.add(e)
    }))));
const g = new Set;
t.forEach((e => e.getFaces().forEach((e => {

    l.push(e), g.add(e)
}))));
const p = Array.from(s.oldFace.values());
for (let e = 0; e < p.length; ++e) {

    const t = p[e].length;
    let o = t;
    for (let t = 0; t < o; ++t) {

        if (!c.has(p[e][t])) continue;
        const i = a.facesMap.faceSources.get(p[e][t]);
        if (!i) throw new Error("tmpret.facesMap.faceSources.get(values[i][k])  ==  undefined");
        let n = !0;
        for (let o = 0; o < i.length; ++o) g.has(i[o])  ||  (n ? p[e][t] = i[o] : p[e].push(i[o]), n = !1);
        n  &&  (p[e][t] = p[e][o - 1], --t, --o)
    }
o  ! ==   t  &&  p[e].splice(o, t - o)
}
l.push(...u.getFaces()),
d._fixMapping2(l, s.oldFace);
for (let e = 0; e < s.bodies.length; ++e) i.push(s.bodies[e]),
r.push(d._getNewMap(s.bodies[e].getFaces(), u, s.oldFace, h));
u = void 0;
break
}
d._fixMapping(u, t[e], a.facesMap.faceSources),
h = d._getNewMap(a.bodies[0].getFaces(), u, a.facesMap.faceSources, h),
d.array.push({

    b1: u,
    b2: t[e],
    type: c.Diff,
    ret: a.bodies[0]
}),
u = a.bodies[0]
}
u  &&  (i.push(u), r.push(h  ||  d._getNewMap(u.getFaces(), u)))
}
const a = d._mergeMap(i, r),
h = d.clipUnion(i, [], o),
u = new Map;
for (let e = 0; e < h.bodies.length; ++e) {

    const t = h.bodies[e].getFaces();
    for (let e = 0; e < t.length; ++e) {

        const o = h.oldFace.get(t[e]);
        if (!o) throw new Error("A matching face exists for any face");
        const i = [];
        for (let e = 0; e < o.length; ++e) {

            const t = a.get(o[e]);
            if (!t) throw new Error("A matching face exists for any face");
            for (let e = 0; e < t.length; ++e) i.push(t[e])
        }
    u.set(t[e], i)
}
}
return {

    bodies: h.bodies,
    oldFace: u
}
}
static _fixMapping2(e, t) {

    const o = Array.from(t.keys()),
    i = new Map;
    for (let t = 0; t < e.length; ++t) i.set(e[t].tag, e[t]);
    for (let e = 0; e < o.length; ++e) {

        const n = t.get(o[e]),
        r = [];
        for (let e = 0; e < n.length; ++e) {

            const t = i.get(n[e].tag);
            if (t) r.push(t);
            else {

                const e = "clipFaceMapping";
                a.BuilderUtil.logError("HSCore.Clipper3d", e, e, e, {
                }),
            s.Logger.console.error("mp.get(values[k].tag)  ==  undefined")
        }
}
t.set(o[e], r)
}
}
static _fixMapping(e, t, o) {

    this._fixMapping2([...e.getFaces(), ...t.getFaces()], o)
}
static clipInter(e, t, o) {

    const i = [],
    a = [];
    for (let h = 0; h < e.length; ++h)
    for (let u = 0; u < t.length; ++u) {

        let g;
        try {

            g = n.alg.BodyEdit.boolean(e[h].clone(), t[u].clone(), l.intersect, o);
            for (const e of g.bodies)
            if (!e.isTopoValid()) throw new Error("捕捉到捕捉到捕捉到捕捉到捕捉到捕捉到捕捉到")
        } catch (i) {

        const a = e[h].clone(),
        p = t[u].clone();
        n.alg.BodyEdit.aligningForArchitecture(a, p);
        try {

            g = n.alg.BodyEdit.boolean(a, p, l.intersect, o)
        } catch (o) {

        throw s.Logger.console.error(i),
        r.Log.d(e[h]),
        r.Log.d(t[u]),
        d._log(i, r.Log.toString(e[h]), r.Log.toString(t[u]), c.Inter, "interinterinterinterinterinterinterinterinter"),
        new Error("interinterinterinterinterinterinterinterinter")
    }
}
if (0   == =  g.bodies.length) continue;
if (1  ! ==   g.bodies.length) throw new Error("unsupport tmpret.bodies.length  ! ==   1");
d._fixMapping(e[h], t[u], g.facesMap.faceSources);
const p = d._getNewMap(g.bodies[0].getFaces(), e[h], g.facesMap.faceSources);
i.push(g.bodies[0]),
a.push(p)
}
const h = d._mergeMap(i, a),
u = d.clipUnion(i, [], o),
g = new Map;
for (let e = 0; e < u.bodies.length; ++e) {

    const t = u.bodies[e].getFaces();
    for (let e = 0; e < t.length; ++e) {

        const o = u.oldFace.get(t[e]);
        if (!o) throw new Error("A matching face exists for any face");
        const i = [];
        for (let e = 0; e < o.length; ++e) {

            const t = h.get(o[e]);
            if (!t) throw new Error("A matching face exists for any face");
            for (let e = 0; e < t.length; ++e) i.push(t[e])
        }
    g.set(t[e], i)
}
}
return {

    bodies: u.bodies,
    oldFace: g
}
}
static _logWhenValid(e, t, o, i) {

    let n,
    a,
    l;
    if (e.toString().includes("body1 is ")) {

        s.Logger.console.error("body1body1body1body1body1body1body1"),
        i = "body1 is invalid";
        const e = d.array.find((e => e.ret   == =  t));
        r.Log.d(e.type),
        r.Log.d(e.b1),
        r.Log.d(e.b2),
        n = r.Log.toString(e.type),
        a = r.Log.toString(e.b1),
        l = r.Log.toString(e.b2)
    } else if (e.toString().includes("body2 is")) {

    s.Logger.console.error("body2body2body2body2body2body2body2"),
    i = "body2 is invalid";
    const e = d.array.find((e => e.ret   == =  o));
    r.Log.d(e.type),
    r.Log.d(e.b1),
    r.Log.d(e.b2),
    n = r.Log.toString(e.type),
    a = r.Log.toString(e.b1),
    l = r.Log.toString(e.b2)
} else r.Log.d(t),
r.Log.d(o),
a = r.Log.toString(t),
l = r.Log.toString(o);
d._log(e, a, l, n, i)
}
static clipUnion(e, t, o) {

    const i = e.slice();
    for (let e = 0; e < t.length; ++e) i.push(t[e]);
    const r = [],
    a = [];
    let h;
    for (; i.length;) {

        let e = i[0];
        for (let t = 1; t < i.length; ++t) {

            let r;
            try {

                r = n.alg.BodyEdit.boolean(e.clone(), i[t].clone(), l.union, o);
                for (const e of r.bodies)
                if (!e.isTopoValid()) throw new Error("捕捉到捕捉到捕捉到捕捉到捕捉到捕捉到捕捉到")
            } catch (a) {

            const c = e.clone(),
            h = i[t].clone();
            n.alg.BodyEdit.aligningForArchitecture(c, h);
            try {

                r = n.alg.BodyEdit.boolean(c, h, l.union, o)
            } catch (o) {

            throw s.Logger.console.error(a),
            d._logWhenValid(a, e, i[t], "unionunionunionunionunionunion"),
            new Error("unionunionunionunionunionunion")
        }
}
if (!(r.bodies.length > 1)) {

    d._fixMapping(e, i[t], r.facesMap.faceSources),
    h = d._getNewMap(r.bodies[0].getFaces(), e, r.facesMap.faceSources, h),
    d.array.push({

        b1: e,
        b2: i[t],
        type: c.Union,
        ret: r.bodies[0]
    }),
i[0] = r.bodies[0],
i[t] = i[i.length - 1],
i.pop(),
e = void 0;
break
}
}
if (e) {

    if (!h) {

        h = new Map;
        const t = e.getFaces(),
        o = (e = e.clone()).getFaces();
        for (let e = 0; e < t.length; ++e) h.set(o[e], [t[e]])
    }
r.push(e),
a.push(h),
h = void 0,
i[0] = i[i.length - 1],
i.pop()
}
}
return {

    bodies: r,
    oldFace: d._mergeMap(r, a)
}
}
static clipXor(e, t, o) {

    throw new Error("unsupport ClipXor")
}
static _getNewMap(e, t, o, i) {

    const n = new Map;
    for (let r = 0; r < e.length; ++r) {

        const a = o ? o.get(e[r]) : [e[r]];
        if (!a) throw new Error("A matching face exists for any face");
        const s = [];
        for (let e = 0; e < a.length; ++e)
        if (a[e].getShell()   == =  t) {

            const t = i ? i.get(a[e]) : [a[e]];
            if (!t) throw new Error("A matching face exists for any face");
            for (let e = 0; e < t.length; ++e) s.push(t[e])
        } else s.push(a[e]);
    n.set(e[r], s)
}
return n
}
static _mergeMap(e, t) {

    const o = new Map;
    for (let i = 0; i < e.length; ++i) {

        const n = e[i].getFaces();
        for (let e = 0; e < n.length; ++e) {

            const r = t[i].get(n[e]);
            if (!r) throw new Error("A matching face exists for any face");
            o.set(n[e], r)
        }
}
return o
}
}
t.Clipper3D = d,
d.array = []
}
