/**
 * Module: module_79900
 * Original ID: 79900
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288);
class n extends i.default {

    _compute(e, t, o, i) {

        if (t.isCeilingFaceHidden()) return [];
        const n = e.getPosition(),
        r = this.getDefaultHeight(t),
        a = e.frontForwardVec,
        s = e.getSize(),
        {

            intensity: l,
            temperature: c,
            ies: d
        } = super.getDefaultLight(e, t, o),
    h = new THREE.Vector2(n.x, n.y);
    return h.add(a.clone().multiplyScalar(s.y / 2)),
    [{

            type: HSCore.Model.LightTypeEnum.SpotLight,
            temperature: c,
            position: h,
            height: r,
            ies: d,
            intensity: l
        }]
}
}
t.default = n
}
