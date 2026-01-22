/**
 * Module: SolverUtil
 * Original ID: 150413
 * Exports: SolverUtil
 */

function(e, t, n) {

    "use strict";
    var o,
    r = this  &&  this.__createBinding  ||  (Object.create ? function(e, t, n, o) {

        void 0   == =  o  &&  (o = n);
        var r = Object.getOwnPropertyDescriptor(t, n);
        r  &&  !("get" in r ? !t.__esModule : r.writable  ||  r.configurable)  ||  (r = {

            enumerable: !0,
            get: function() {

                return t[n]
            }
    }), Object.defineProperty(e, o, r)
} : function(e, t, n, o) {

void 0   == =  o  &&  (o = n), e[o] = t[n]
}),
a = this  &&  this.__setModuleDefault  ||  (Object.create ? function(e, t) {

    Object.defineProperty(e, "default", {

        enumerable: !0,
        value: t
    })
} : function(e, t) {

e.default = t
}),
i = this  &&  this.__importStar  ||  (o = function(e) {

    return o = Object.getOwnPropertyNames  ||  function(e) {

        var t = [];
        for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[t.length] = n);
        return t
    }, o(e)
}, function(e) {

if (e  &&  e.__esModule) return e;
var t = {
};
if (null  !=  e)
for (var n = o(e), i = 0; i < n.length; i++) "default"  ! ==   n[i]  &&  r(t, e, n[i]);
return a(t, e), t
});
Object.defineProperty(t, "__esModule", {

    value: !0
}),
t.SolverUtil = void 0;
const s = i(n(336612)),
c = n(815362),
l = n(629764),
d = n(635589),
u = n(206618),
h = n(76268),
f = n(420733),
g = n(598316),
p = n(15767),
y = n(560778);
class m {

    static forEachIn(e, t) {

        for (const n in e)
        if (Object.prototype.hasOwnProperty.call(e, n)  &&  !0   == =  t(n, e[n])) return
    }
static getFlatEntities(e) {

    return g.ModelUtil.getFlatEntities(e, f.BodyOperator.getBodyIdFromBodyEntity)
}
static getValidPickedInfo(e, t, n) {

    if (e  &&  t) {

        const o = g.ModelUtil.couldMove(e, n),
        r = g.ModelUtil.couldMove(t, n);
        if (o > 0  ||  r > 0) {

            const a = e instanceof u.EntityObject ? e.getTopParent() : e.entity,
            i = t instanceof u.EntityObject ? t.getTopParent() : t.entity;
            if (a   == =  i) {

                const s = m.getEntityFaceTypeInSpace(e, a, n, 1);
                if (!s) return;
                const c = m.getEntityFaceTypeInSpace(t, i, n, -1);
                if (!c) return;
                return {

                    ef1: {

                        ...s,
                        moveable: o > 0
                    },
                ef2: {

                    ...c,
                    moveable: r > 0
                }
        }
}
} else if (-1   == =  o  &&  -1   == =  o) return !1
}
}
static extractModelChangedProperties(e, t, n) {

    const o = [];
    for (let r = 0; r < e.length; r++) {

        const a = e[r],
        {

            id: i
        } = a,
    s = t.get(i);
    if (s) {

        if (s.getUniqueParent()) {

            const e = (new c.Matrix4).fromArray(d.HSCore.Util.Matrix3DHandler.getEntityA2BMatrix(n, s).toArray()),
            t = m.getBodyBox(a, e),
            r = m.getEntityBoxBasedOnCenter(s),
            i = p.MathUtil.distanceOfBox(t, r),
            l = i.distanceTo({

                x: 0,
                y: 0,
                z: 0
            });
        if (Math.abs(l) > 1e-6) {

            const e = (new c.Matrix4).fromArray(d.HSCore.Util.Matrix3DHandler.getMatrix4(s).toArray());
            i.vecTransform(e);
            const {

                x: t,
                y: n,
                z: r
            } = s,
        a = new c.Vector3(t, n, r).add(i);
        o.push({

            entity: s,
            position: a
        })
}
}
}
}
return o
}
static getOppositeFaceType(e) {

    return b.get(e)
}
static getChangedBodys(e, t, n) {

    n = n  ||  m.getFlatEntities(t);
    return e.filter((e => m.isBodyChanged(e, t, n)))
}
static isBodyChanged(e, t, n) {

    const {

        id: o
    } = e;
let r = !1;
return n.has(o)  &&  (r = e.forEachFace((e => m.isFaceChanged(e, t, n)))),
r
}
static isFaceChanged(e, t, n) {

    const {

        faceId: o,
        surface: r
    } = e,
a = h.FaceOperator.getFaceInfoFromFaceId(o);
if (!a) return !1;
const {

    id: i,
    type: s
} = a,
c = f.BodyOperator.getBodyIdFromBodyEntity(i),
l = n.get(c);
if (l) {

    const e = p.MathUtil.createSurfaceInRootCoordSys(l, t, s);
    return !p.MathUtil.isSurfaceEqual(r, e)
}
return !1
}
static getBodyBox(e, t) {

    return e.getBoundingBox(t)
}
static getEntityBox(e, t) {

    const {

        XLength: n,
        YLength: o,
        ZLength: r
    } = e,
a = n,
i = -o,
s = r;
return (0, y.createHSBox3)({

    x: 0,
    y: i,
    z: 0
}, {

x: a,
y: 0,
z: s
}, t)
}
static getEntityBoxBasedOnCenter(e, t) {

    const {

        XLength: n,
        YLength: o,
        ZLength: r
    } = e,
a = -n / 2,
i = n / 2,
s = -o / 2,
c = o / 2,
l = r;
return (0, y.createHSBox3)({

    x: a,
    y: s,
    z: 0
}, {

x: i,
y: c,
z: l
}, t)
}
static getEntityFaceTypeInSpace(e, t, n, o) {

    if (!(e instanceof u.EntityObject)) return e;
    const r = new s.Vector3;
    r.setComponent(n, o);
    const a = [l.EN_TYPE.EN_LEFT,
        l.EN_TYPE.EN_RIGHT,
        l.EN_TYPE.EN_FRONT,
        l.EN_TYPE.EN_BACK,
        l.EN_TYPE.EN_BOTTOM,
        l.EN_TYPE.EN_TOP],
    i = (new s.Matrix4).extractRotation(d.HSCore.Util.Matrix3DHandler.getEntityA2BMatrix(e, t)),
    c = new s.Vector3;
    for (let n = 0; n < 3; n++) {

        if (c.set(0, 0, 0), c.setComponent(n, -1), c.applyMatrix4(i), r.dot(c) > .99) return {

            entity: e,
            root: t,
            face: a[2 * n]
        };
    if (c.set(0, 0, 0), c.setComponent(n, 1), c.applyMatrix4(i), r.dot(c) > .99) return {

        entity: e,
        root: t,
        face: a[2 * n + 1]
    }
}
return null
}
}
t.SolverUtil = m;
const b = new Map([]);
b.set(l.EN_TYPE.EN_LEFT, l.EN_TYPE.EN_RIGHT),
b.set(l.EN_TYPE.EN_RIGHT, l.EN_TYPE.EN_LEFT),
b.set(l.EN_TYPE.EN_FRONT, l.EN_TYPE.EN_BACK),
b.set(l.EN_TYPE.EN_BACK, l.EN_TYPE.EN_FRONT),
b.set(l.EN_TYPE.EN_BOTTOM, l.EN_TYPE.EN_TOP),
b.set(l.EN_TYPE.EN_TOP, l.EN_TYPE.EN_BOTTOM)
}
