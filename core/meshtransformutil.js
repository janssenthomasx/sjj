/**
 * Module: MeshTransformUtil
 * Original ID: 97740
 * Exports: MeshTransformUtil
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.MeshTransformUtil = void 0;
class o {

    static transformPositions3d(e, t) {

        for (let o = 0; o < e.length; o  +=  3) {

            const i = e[o],
            n = e[o + 1],
            r = e[o + 2];
            e[o] = i * t[0] + n * t[4] + r * t[8] + t[12],
            e[o + 1] = i * t[1] + n * t[5] + r * t[9] + t[13],
            e[o + 2] = i * t[2] + n * t[6] + r * t[10] + t[14]
        }
}
static transformPositions3dTo2d(e, t, o) {

    for (let i = 0, n = 0; i < e.length; i  +=  3, ++n) t[2 * n] = e[i] * o[0] + e[i + 1] * o[4] + e[i + 2] * o[8] + o[12],
    t[2 * n + 1] = e[i] * o[1] + e[i + 1] * o[5] + e[i + 2] * o[9] + o[13]
}
static transformPositions2d(e, t) {

    for (let o = 0; o < e.length; o  +=  2) {

        const i = e[o],
        n = e[o + 1];
        e[o] = i * t[0] + n * t[3] + t[6],
        e[o + 1] = i * t[1] + n * t[4] + t[7]
    }
}
static transformXYZ(e, t) {

    const o = e.x * t[0] + e.y * t[4] + e.z * t[8] + t[12],
    i = e.x * t[1] + e.y * t[5] + e.z * t[9] + t[13],
    n = e.x * t[2] + e.y * t[6] + e.z * t[10] + t[14];
    return e.x = o,
    e.y = i,
    e.z = n,
    e
}
static transformedXYZ(e, t) {

    return o.transformXYZ({

        x: e.x,
        y: e.y,
        z: e.z
    }, t)
}
}
t.MeshTransformUtil = o
}
