/**
 * Module: module_87067
 * Original ID: 87067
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
        r = e.frontForwardVec,
        a = e.getSize(),
        s = Math.max(a.x, a.y),
        l = this.getDefaultHeight(t),
        {

            intensity: c,
            temperature: d,
            ies: h
        } = super.getDefaultLight(e, t, o),
    u = new THREE.Vector2(n.x, n.y);
    u.add(r.clone().multiplyScalar(a.y / 2 + .16));
    const g = [];
    if (s < 2) {

        const e = {

            type: HSCore.Model.LightTypeEnum.SpotLight,
            temperature: d,
            intensity: c,
            position: u,
            height: l,
            ies: h
        };
    g.push(e)
} else {

const e = r.clone().rotateAround({

    x: 0,
    y: 0
}, THREE.Math.degToRad(90)),
i = 1;
let a = u.clone().add(e.clone().multiplyScalar(i)),
s = u.clone().sub(e.clone().multiplyScalar(i));
a = this._adjustPosition(a, t, -.5)  ||  a,
s = this._adjustPosition(s, t, -.5)  ||  s,
o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (a = this._adjustPosition(a, t, -.65)  ||  a, s = this._adjustPosition(s, t, -.65)  ||  s);
const p = Object.assign(Object.assign({
}, n), a),
f = Object.assign(Object.assign({
}, n), s),
m = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: p,
    height: l,
    ies: h
},
y = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: f,
    height: l,
    ies: h
};
g.push(m),
g.push(y)
}
return g
}
}
t.default = n
}
