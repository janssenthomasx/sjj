/**
 * Module: module_68320
 * Original ID: 68320
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.calcCoordinateSystem = t.getNewBufferGeometryWithUvTransform = t.getNewBufferGeometryWithUvTransformForBrick = t.getNewBufferGeometry = void 0;
const i = o(42640),
n = o(41861);

function r(e, t) {

    const o = [],
    r = [],
    a = [],
    s = [];
    t = t  ||  12;
    for (let t = 0, o = e.length; t < o; t++) {

        const o = e[t].outer,
        l = e[t].holes,
        c = [],
        d = [];
        o.forEach((e => {

            c.push([e.X, e.Y])
        })),
    l.forEach((e => {

        const t = [];
        e.forEach((e => {

            t.push([e.X, e.Y])
        })), d.push(t)
}));
try {

    i.polygon.triangulate(c, d).forEach((t => {

        t.forEach((t => {

            if (r.push(t[0], t[1], 0), a.push(0, 0, 1), e.isSeam) {

                const o = new THREE.Vector3(t[0], t[1], 0),
                i = HSCore.Util.Math.getDistToLine(o, e.uvDescription.uDirection),
                n = HSCore.Util.Math.getDistToLine(o, e.uvDescription.vDirection) / e.uvDescription.uLength,
                r = i / e.uvDescription.vLength;
                s.push(n, r)
            } else s.push(t[0], t[1])
    }))
}))
} catch (e) {

n.Logger.console.error(e)
}
}
for (let e = 0, t = r.length; e < t / 3; e++) o.push(e);
const l = new THREE.BufferGeometry;
return l.addAttribute("position", new THREE.Float32BufferAttribute(r, 3)),
l.addAttribute("normal", new THREE.Float32BufferAttribute(a, 3)),
l.addAttribute("uv", new THREE.Float32BufferAttribute(s, 2)),
l.setIndex(new THREE.Uint32BufferAttribute(o, 1)),
l
}

function a(e) {

    return HSCore.Util.Math.isZero(e) ? 0 : e
}

function s(e) {

    const t = e.shapes,
    o = e.matBound  ||  e.bound,
    i = e.pavingOption.point;
    let n = 0;
    const s = o ? new THREE.Vector2(o.left, o.top) : new THREE.Vector2(0, 0);
    if (i  &&  "default-normal"  ! ==   e.pavingOption.type  &&  e.material  &&  !e.material.alignType) {

        const t = e.material.rotation  ||  0,
        o = e.pavingOption.rotation  ||  0;
        n = a(THREE.Math.degToRad(o - t))
    }
const l = r(t),
c = new THREE.Vector2(1, -1),
d = l.attributes.uv.array,
h = new THREE.Vector2;
let u;
e.pavingOption.point  &&  (u = new THREE.Vector2(e.pavingOption.point.x, e.pavingOption.point.y)),
u  ||  (u = o ? new THREE.Vector2(o.width / 2, o.height / 2) : new THREE.Vector2(0, 0)),
u.x  +=  s.x,
u.y  +=  s.y;
const g = new THREE.Vector2(u.x + (e.pavingOption.defaultOffsetX ? e.pavingOption.defaultOffsetX : 0), u.y + (e.pavingOption.defaultOffsetY ? e.pavingOption.defaultOffsetY : 0));
for (let e = 0; e < d.length; e  +=  2) h.fromArray(d, e).rotateAround(u, -n  ||  0).sub(g).multiply(c).toArray(d, e);
const p = l.attributes.normal.array,
f = new THREE.Vector3;
for (let e = 0; e < p.length; e  +=  3) f.fromArray(p, e).negate().toArray(p, e);
const m = l.index.array;
let y;
for (let e = 0; e < m.length; e  +=  3) y = m[e + 1],
m[e + 1] = m[e + 2],
m[e + 2] = y;
return l
}

function l(e, t) {

    const o = e.pavingOption.point;
    let i = 0,
    n = {

        x: 0,
        y: 0
    };
const r = new THREE.Vector2(0, 0);
if (o  &&  "default-normal"  ! ==   e.pavingOption.type  &&  e.material  &&  !e.material.alignType) {

    const t = e.material.rotation  ||  0,
    s = e.pavingOption.rotation  ||  0;
    i = a(THREE.Math.degToRad(s - t)),
    r.add(new THREE.Vector2(o.x, o.y)),
    n.x = e.pavingOption.defaultOffsetX ? e.pavingOption.defaultOffsetX : 0,
    n.y = e.pavingOption.defaultOffsetY ? e.pavingOption.defaultOffsetY : 0
}
const s = Math.cos(i),
l = -Math.sin(i),
c = Math.sin(i),
d = Math.cos(i);
r.x  +=  n.x,
r.y  +=  n.y;
const h = s * r.x + l * r.y - n.x,
u = c * r.x + d * r.y - n.y;
t.offset.x  +=  t.xDirection.x * h + t.yDirection.x * u,
t.offset.y  +=  t.xDirection.y * h + t.yDirection.y * u;
const g = t.xDirection.x * s + t.yDirection.x * c,
p = t.xDirection.x * l + t.yDirection.x * d,
f = t.xDirection.y * s + t.yDirection.y * c,
m = t.xDirection.y * l + t.yDirection.y * d;
t.xDirection.x = g,
t.xDirection.y = f,
t.yDirection.x = p,
t.yDirection.y = m
}
t.getNewBufferGeometry = function (e) {

    const t = e.shapes,
    o = e.matBound,
    i = e.pavingOption.point;
    let n = 0,
    s = {

        x: 0,
        y: 0
    };
const l = new THREE.Vector2(0, 0),
c = o ? new THREE.Vector2(o.left, o.top) : new THREE.Vector2(0, 0);
if (i  &&  "default-normal"  ! ==   e.pavingOption.type  &&  e.material  &&  !e.material.alignType) {

    const t = e.material.rotation  ||  0,
    o = e.pavingOption.rotation  ||  0;
    n = a(THREE.Math.degToRad(o - t));
    const r = i.x,
    c = i.y;
    l.add(new THREE.Vector2(r, c)),
    s.x  -=  e.pavingOption.defaultOffsetX ? e.pavingOption.defaultOffsetX : 0,
    s.y  -=  e.pavingOption.defaultOffsetY ? e.pavingOption.defaultOffsetY : 0
}
const d = r(t),
h = d.attributes.uv.array,
u = new THREE.Vector2,
g = new THREE.Vector2(1, -1);
for (let e = 0; e < h.length; e  +=  2) u.fromArray(h, e).sub(c).multiply(g).sub(new THREE.Vector2(l.x, -l.y)).rotateAround(new THREE.Vector2(s.x, -s.y), n  ||  0).toArray(h, e);
const p = d.attributes.normal.array,
f = new THREE.Vector3;
for (let e = 0; e < p.length; e  +=  3) f.fromArray(p, e).negate().toArray(p, e);
const m = d.index.array;
let y;
for (let e = 0; e < m.length; e  +=  3) y = m[e + 1],
m[e + 1] = m[e + 2],
m[e + 2] = y;
return d
},
t.getNewBufferGeometryWithUvTransformForBrick = s,
t.getNewBufferGeometryWithUvTransform = function (e) {

    if (e.isBrick) return s(e);
    const t = e.shapes,
    o = e.matBound  ||  e.bound,
    i = e.pavingOption.point;
    t.isSeam = e.isSeam,
    t.uvDescription = e.uvDescription;
    let n = 0,
    l = {

        x: 0,
        y: 0
    },
c = new THREE.Vector2(0, 0);
const d = o ? new THREE.Vector2(o.left, o.top) : new THREE.Vector2(0, 0);
if (i  &&  "default-normal"  ! ==   e.pavingOption.type  &&  e.material  &&  !e.material.alignType) {

    const t = e.material.rotation  ||  0,
    o = e.pavingOption.rotation  ||  0;
    n = a(THREE.Math.degToRad(o - t));
    const r = i.x,
    s = i.y;
    c.add(new THREE.Vector2(r, s)),
    l.x  -=  e.pavingOption.defaultOffsetX ? e.pavingOption.defaultOffsetX : 0,
    l.y  -=  e.pavingOption.defaultOffsetY ? e.pavingOption.defaultOffsetY : 0
}
const h = r(t),
u = new THREE.Vector2(1, -1),
g = h.attributes.uv.array,
p = new THREE.Vector2;
if (!t.isSeam)
for (let e = 0; e < g.length; e  +=  2) p.fromArray(g, e).sub(d).multiply(u).toArray(g, e);
c = new THREE.Vector2(c.x, -c.y),
l = new THREE.Vector2(l.x, -l.y);
const f = (new THREE.Matrix3).translate(-c.x, -c.y),
m = (new THREE.Matrix3).translate(-l.x, -l.y),
y = (new THREE.Matrix3).rotate(-n  ||  0),
_ = (new THREE.Matrix3).translate(l.x, l.y),
C = (new THREE.Matrix3).multiplyMatrices(y, m),
S = (new THREE.Matrix3).multiplyMatrices(_, C),
P = (new THREE.Matrix3).multiplyMatrices(S, f),
E = h.attributes.normal.array,
M = new THREE.Vector3;
for (let e = 0; e < E.length; e  +=  3) M.fromArray(E, e).negate().toArray(E, e);
const v = h.index.array;
let b;
for (let e = 0; e < v.length; e  +=  3) b = v[e + 1],
v[e + 1] = v[e + 2],
v[e + 2] = b;
return h.uvTransform = P,
h
},
t.calcCoordinateSystem = function (e) {

    const t = {

        offset: {

            x: 0,
            y: 0
        },
    xDirection: {

        x: 0,
        y: 0
    },
yDirection: {

    x: 0,
    y: 0
}
};
if (e.isBrick) {

    const o = e.matBound  ||  e.bound;
    let i = 0;
    if (e.pavingOption.point  &&  "default-normal"  ! ==   e.pavingOption.type  &&  e.material  &&  !e.material.alignType) {

        const t = e.material.rotation  ||  0,
        o = e.pavingOption.rotation  ||  0;
        i = a(THREE.Math.degToRad(o - t))
    }
const n = e.pavingOption.point ? {

    x: e.pavingOption.point.x,
    y: e.pavingOption.point.y
} : o ? {

x: o.width / 2,
y: o.height / 2
} : {

x: 0,
y: 0
};
n.x  +=  o ? o.left : 0,
n.y  +=  o ? o.top : 0;
const r = {

    x: e.pavingOption.defaultOffsetX ? n.x + e.pavingOption.defaultOffsetX : 0,
    y: e.pavingOption.defaultOffsetY ? n.y + e.pavingOption.defaultOffsetY : 0
};
let s = Math.cos(i),
l = -Math.sin(i),
c = Math.sin(i),
d = Math.cos(i);
r.x = n.x - r.x,
r.y = n.y - r.y,
t.offset.x = n.x - (r.x * s + r.y * l),
t.offset.y = n.y - (r.x * c + r.y * d),
l = -l,
c = -c,
t.xDirection.x = s,
t.xDirection.y = -c,
t.yDirection.x = l,
t.yDirection.y = -d
} else if (e.isSeam) t.offset.x = e.uvDescription.uDirection.start.x,
t.offset.y = e.uvDescription.uDirection.start.y,
t.xDirection.x = e.uvDescription.uDirection.end.x - e.uvDescription.uDirection.start.x,
t.xDirection.y = e.uvDescription.uDirection.end.y - e.uvDescription.uDirection.start.y,
t.yDirection.x = e.uvDescription.vDirection.end.x - e.uvDescription.vDirection.start.x,
t.yDirection.y = e.uvDescription.vDirection.end.y - e.uvDescription.vDirection.start.y,
l(e, t);
else {

    const o = e.matBound  ||  e.bound;
    t.offset.x = o.left,
    t.offset.y = o.top,
    t.xDirection.x = 1,
    t.xDirection.y = 0,
    t.yDirection.x = 0,
    t.yDirection.y = 1,
    l(e, t),
    t.yDirection.x  *=  -1,
    t.yDirection.y  *=  -1
}
return t
}
}
