/**
 * Module: module_99684
 * Original ID: 99684
 */

(e, t, o) => {

    "use strict";
    o.r(t),
    o.d(t, {

        BoundUtil: () => i
    }),
o(60537),
o(61227),
o(4968),
o(2121);
const i = {

    getLocalBoundOutline(e, t, o) {

        const n = i.getLocalBoundBox3d(e, t, o);
        return n ? [{

                x: n.square.minX,
                y: n.square.minY
            },
        {

            x: n.square.maxX,
            y: n.square.minY
        },
    {

        x: n.square.maxX,
        y: n.square.maxY
    },
{

    x: n.square.minX,
    y: n.square.maxY
}] : []
},
getBoundOutline(e, t, o) {

    const n = i.getLocalBoundOutline(e, t, o);
    if (!n) return [];
    const r = {

        x: 0,
        y: 0
    };
return n.map((t => HSCore.Util.Math.rotatePointCW(r, t, e.rotation).add(e)))
},
getLocalBoundBox3d(e, t, o) {

    const n = i.getLocalBound3dPoints(e, t, o);
    return i.getBoundBox(n)
},
getBoundingBox3d: (e, t, o) => i.getBoundBox(i.getBound3dPoints(e, t, o)),
getLocalBound3dPoints: (e, t, o) => e instanceof HSCore.Model.DExtruding ? i.getExtrudingLocalBound3dPoints(e) : e instanceof HSCore.Model.DContent ? i.getDContentLocalBound3dPoints(e, o) : e instanceof HSCore.Model.DAssembly ? i.getDAssemblyLocalBound3dPoints(e, t, o) : e instanceof HSCore.Model.Content ? i.getContentLocalBound3dPoints(e, o) : void 0,
getBound3dPoints(e, t, o, n) {

    const r = i.getLocalBound3dPoints(e, t, o);
    if (r) {

        const t = n  ||  HSCore.Util.Matrix3DHandler.getMatrix4(e);
        return r.map((e => e.applyMatrix4(t)))
    }
return []
},
getGlobalBound3dPoints(e, t, o) {

    const n = i.getLocalBound3dPoints(e, t, o);
    if (n) {

        const t = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(e);
        return n.map((e => e.applyMatrix4(t)))
    }
return []
},
getGlobalBoundingBox3d: (e, t, o) => i.getBoundBox(i.getGlobalBound3dPoints(e, t, o)),
getBoundBox(e) {

    if (0  ==  e.length) return null;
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
return s.left = n,
s.right = t,
s.bottom = a,
s.top = i,
s.front = r,
s.back = o,
s.square = {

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
},
getExtrudingLocalBound3dPoints(e) {

    const t = e.getPaths();
    if (!e.__direction) return [];
    const o = t[0];
    if (!o  ||  o.length  <=  2) return [];
    const i = [],
    n = e.__direction,
    r = new THREE.Vector3(n.x, n.y, n.z);
    return r.setLength(e.height),
    o.forEach((e => {

        const t = new THREE.Vector3(e.x, e.y, e.z),
        o = t.clone().add(r);
        i.push(t), i.push(o)
    })),
i
},
getDContentLocalBound3dPoints(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    return i.getContentLocalBound3dPoints(e, t)
},
getDAssemblyLocalBound3dPoints(e, t, o) {

    const n = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(e),
    r = new THREE.Matrix4;
    r.getInverse(n);
    const a = function (e, o) {

        return o = o  ||  [],
        e.forEachChild  &&  e.forEachChild((e => {

            e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)  ||  (t  &&  e instanceof HSCore.Model.DContent ? o.push({

                entity: e,
                getLocalBound3dPoints: i.getDContentLocalBound3dPoints
            }) : e instanceof HSCore.Model.DExtruding ? o.push({

            entity: e,
            getLocalBound3dPoints: i.getExtrudingLocalBound3dPoints
        }) : e instanceof HSCore.Model.DAssembly  &&  o.push({

        entity: e,
        getLocalBound3dPoints: i.getDAssemblyLocalBound3dPoints
    }))
})),
o
}(e),
s = [];
return a.forEach((e => {

    const {

        entity: i,
        getLocalBound3dPoints: n
    } = e, a = n(i, t, o);
if (a) {

    const e = HSCore.Util.Matrix3DHandler.getGlobalMatrix4(i);
    e.premultiply(r), a.forEach((t => {

        t.applyMatrix4(e), s.push(t)
    }))
}
})),
s
},
getContentLocalBound3dPoints(e) {

    let t = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    const o = t ? 0 : -e.ZLength / 2,
    i = t ? e.ZLength : e.ZLength / 2,
    n = [];
    return [{

            x: -e.XLength / 2,
            y: -e.YLength / 2
        },
    {

        x: e.XLength / 2,
        y: -e.YLength / 2
    },
{

    x: e.XLength / 2,
    y: e.YLength / 2
},
{

    x: -e.XLength / 2,
    y: e.YLength / 2
}].forEach((e => {

n.push(new THREE.Vector3(e.x, e.y, o)), n.push(new THREE.Vector3(e.x, e.y, i))
})),
n
}
}
}
