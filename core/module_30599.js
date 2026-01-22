/**
 * Module: module_30599
 * Original ID: 30599
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288);
class n extends i.default {

    _compute(e, t, o, i) {

        if (t.isCeilingFaceHidden()) return [];
        const r = e.getPosition(),
        a = e.getSize().y / 2 + n.offset,
        {

            intensity: s,
            temperature: l,
            ies: c
        } = super.getDefaultLight(e, t, o),
    d = new THREE.Vector2(r.x, r.y),
    h = new THREE.Vector2;
    return h.addVectors(d, e.frontForwardVec.multiplyScalar(a)),
    [Object.assign(Object.assign({
        }, super.getDefaultLight(e, t, o)), {

        position: {

            x: h.x,
            y: h.y,
            z: r.z
        },
    ies: c,
    intensity: s,
    temperature: l
})]
}
}
t.default = n,
n.offset = .16
}
