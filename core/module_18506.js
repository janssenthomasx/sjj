/**
 * Module: module_18506
 * Original ID: 18506
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        Matrix3DHandler: () => a
    }),
o(4155),
o(60537),
o(38776);
var i = o(49604);
const n = function (e, t) {

    let o = e[t]  ||  0;
    return o %= 360,
    o * Math.PI / 180
},
r = new i.Euler(0, 0, 0, "XYZ"),
a = {

    getMatrix4(e, t) {

        const o = e.x  ||  0,
        a = e.y  ||  0,
        s = e.z  ||  0,
        l = n(e, "XRotation"),
        c = n(e, "YRotation");
        let d = n(e, "ZRotation");
        e instanceof HSCore.Model.ParametricDoor  &&  (d = e.getFinalZRotation());
        let h = e.XScale  ||  1;
        const u = e.YScale  ||  1,
        g = e.ZScale  ||  1;
        if (t) {

            const {

                flip: t
            } = e;
        1  ==  t  &&  (h  *=  -1)
    }
r.set(-l, -c, -d);
const p = new i.Matrix4;
p.makeRotationFromEuler(r);
const f = p.elements;
return f[12] = o,
f[13] = a,
f[14] = s,
1  ! ==   h  &&  (f[0]  *=  h, f[1]  *=  h, f[2]  *=  h),
1  ! ==   u  &&  (f[4]  *=  u, f[5]  *=  u, f[6]  *=  u),
1  ! ==   g  &&  (f[8]  *=  g, f[9]  *=  g, f[10]  *=  g),
p
},
getMatrix4WithAnimationMat(e, t) {

    let o = a.getMatrix4(e, t);
    const i = a.getAnimationLastMatrix4(e),
    n = a.getInverseAnimationMatrix4(e);
    return n  &&  (o = n.multiply(o)),
    i  &&  (o = o.multiply(i)),
    o
},
getGlobalMatrix4(e, t) {

    const o = new i.Matrix4,
    n = a.entityToRootPath(e);
    for (const e of n) {

        var s;
        const n = a.getMatrix4WithAnimationMat(e, t),
        l = null   == =  (s = e.parent)  ||  void 0   == =  s ? void 0 : s.shapeRotation;
        if (l) {

            const e = new i.Matrix4;
            r.set(-(l.x  ||  0) * Math.PI / 180, -(l.y  ||  0) * Math.PI / 180, -(l.z  ||  0) * Math.PI / 180),
            e.makeRotationFromEuler(r),
            n.premultiply(e)
        }
    o.premultiply(n)
}
return o
},
getGlobalMatrix4WithoutSelfAnimationMat(e, t) {

    const o = new i.Matrix4,
    n = a.entityToRootPath(e);
    for (const i of n) {

        let n;
        n = i.ID   == =  e.ID ? a.getMatrix4(i, t) : a.getMatrix4WithAnimationMat(i, t),
        o.premultiply(n)
    }
return o
},
getAnimationLastMatrix4: e => void 0  ! ==   e.anchor  &&  void 0  ! ==   e.anchorAxis  &&  void 0  ! ==   e.translation ? a.getAnimationMatrix4(e) : e.animationMatrix4 ? e.animationMatrix4.clone() : void 0,
getInverseAnimationMatrix4(e) {

    const t = e.parent;
    if (t  &&  !1   == =  e.followParentAnimation) {

        const e = a.getAnimationLastMatrix4(t);
        if (e) return (new i.Matrix4).getInverse(e)
    }
},
getAnimationInfoMatrix(e) {

    const t = new i.Matrix4,
    o = new i.Matrix4,
    n = e.rotation,
    r = e.translation;
    if (n) {

        const e = new i.Matrix4,
        r = HSCore.Util.Math.toRadians(n.angle % 360);
        o.identity(),
        e.multiply(o.makeTranslation(n.anchor[0], n.anchor[1], n.anchor[2])),
        o.identity(),
        e.multiply(o.makeRotationAxis(new i.Vector3(n.anchorAxis[0], n.anchorAxis[1], n.anchorAxis[2]), -r)),
        o.identity(),
        e.multiply(o.makeTranslation(-n.anchor[0], -n.anchor[1], -n.anchor[2])),
        t.multiply(e)
    }
return r  &&  t.multiply((new i.Matrix4).makeTranslation(r[0], r[1], r[2])),
t
},
getAnimationMatrix4(e) {

    const t = function (e) {

        return void 0  ! ==   e.anchor  &&  void 0  ! ==   e.anchorAxis  &&  void 0  ! ==   e.angle  &&  0  !=  e.angle
    }(e);
let o;
if (t  &&  (o = function (e) {

    const t = new i.Matrix4,
    o = n(e, "angle"),
    r = e.anchor,
    a = e.anchorAxis;
    t.makeRotationAxis(new i.Vector3(a[0], a[1], a[2]), -o);
    const s = t.elements;
    return s[12] = r[0] - s[0] * r[0] - s[4] * r[1] - s[8] * r[2], s[13] = r[1] - s[1] * r[0] - s[5] * r[1] - s[9] * r[2], s[14] = r[2] - s[2] * r[0] - s[6] * r[1] - s[10] * r[2], t
}(e)), void 0  ! ==   e.translation) {

const t = e.translation;
if (void 0   == =  o) o = new i.Matrix4,
o.makeTranslation(t[0], t[1], t[2]);
else {

    const e = o.elements;
    e[12]  +=  e[0] * t[0] + e[4] * t[1] + e[8] * t[2],
    e[13]  +=  e[1] * t[0] + e[5] * t[1] + e[9] * t[2],
    e[14]  +=  e[2] * t[0] + e[6] * t[1] + e[10] * t[2]
}
}
return void 0   == =  o  &&  (o = new i.Matrix4),
o
},
entityToRootPath(e) {

    const t = [];
    let o = e;
    for (; o  &&  !(o instanceof HSCore.Model.Layer);) t.push(o),
    o = o.getUniqueParent()  ||  o.getFirstParent();
    return t
},
convertQuaternion2euler(e) {

    const t = Math.atan2(2 * (e.w * e.x + e.y * e.z), 1 - 2 * (e.x * e.x + e.y * e.y)),
    o = Math.asin(2 * (e.w * e.y - e.z * e.x)),
    n = Math.atan2(2 * (e.w * e.z + e.x * e.y), 1 - 2 * (e.y * e.y + e.z * e.z));
    return {

        XRotation: i.Math.radToDeg(t),
        YRotation: i.Math.radToDeg(o),
        ZRotation: i.Math.radToDeg(n)
    }
},
getEntityMatrixData(e, t) {

    const o = a.getGlobalMatrix4(e, t),
    n = new i.Vector3,
    r = new i.Quaternion,
    s = new i.Vector3(1, 1, 1);
    o.decompose(n, r, s);
    const {

        XRotation: l,
        YRotation: c,
        ZRotation: d
    } = a.convertQuaternion2euler(r);
return {

    pos: n,
    quat: r,
    scal: s,
    euler: {

        x: l,
        y: c,
        z: d
    }
}
},
getContentTopPAssemblyGlobalRotationMatrix4(e, t) {

    const o = new i.Matrix4,
    n = e.getFirstParentOfType(HSCore.Model.PContent);
    if (n) {

        const e = n.getUniqueParent();
        if (e) {

            const i = a.getGlobalMatrix4(e, t);
            o.extractRotation(i)
        }
}
return o
},
getPContentRotationMatrix4(e, t) {

    const o = new i.Matrix4,
    n = e.getFirstParentOfType(HSCore.Model.PContent);
    if (n) {

        const e = a.getMatrix4WithAnimationMat(n, t);
        o.extractRotation(e)
    }
return o
},
isIdentityMat3(e) {

    if (!e) return !0;
    let t = e;
    if (Array.isArray(t)  ||  (t = e.elements), !t  ||  !t.length) return !0;
    const o = t[0],
    i = t[4],
    n = t[8];
    let r = !1;
    GeLib.MathUtils.nearlyEqual(o, 1)  &&  GeLib.MathUtils.nearlyEqual(i, 1)  &&  GeLib.MathUtils.nearlyEqual(n, 1)  &&  (r = !0);
    let a = !1;
    return GeLib.MathUtils.isZero(t[1])  &&  GeLib.MathUtils.isZero(t[2])  &&  GeLib.MathUtils.isZero(t[3])  &&  GeLib.MathUtils.isZero(t[5])  &&  GeLib.MathUtils.isZero(t[6])  &&  GeLib.MathUtils.isZero(t[7])  &&  (a = !0),
    r  &&  a
},
getEntityA2BMatrix(e, t) {

    const o = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(t),
    n = new i.Matrix4;
    n.getInverse(o);
    const r = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(e);
    return n.multiply(r),
    n
}
}
}
