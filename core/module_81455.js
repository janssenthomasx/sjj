/**
 * Module: module_81455
 * Original ID: 81455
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
        a = e.getSize(),
        s = Math.max(a.x, a.y),
        l = e.getRotation(),
        {

            intensity: c,
            temperature: d,
            ies: h
        } = super.getDefaultLight(e, t, o),
    u = [{

            type: HSCore.Model.LightTypeEnum.SpotLight,
            temperature: d,
            intensity: c,
            position: n,
            height: r,
            ies: h
        }];
if (s  >=  2) {

    let e,
    o = s / 2 - .35;
    o = s  <=  3.8 ? s / 2 - .35 : (s - .7) / 4,
    e = a.x > a.y ? new THREE.Vector2(1, 0) : new THREE.Vector2(0, 1),
    Math.abs(l % 180) > 5  &&  e.rotateAround(new THREE.Vector2(0, 0), Math.PI * (l % 180) / 180);
    const i = new THREE.Vector2(n.x, n.y),
    g = i.clone().add(e.clone().multiplyScalar(o));
    let p = this._adjustPosition(g, t, -.75)  ||  g;
    const f = Object.assign(Object.assign({
    }, n), p),
m = i.clone().sub(e.clone().multiplyScalar(o));
p = this._adjustPosition(m, t, -.75)  ||  m;
const y = Object.assign(Object.assign({
}, n), p),
_ = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: f,
    height: r,
    ies: h
},
C = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: y,
    height: r,
    ies: h
};
u.push(_),
u.push(C)
}
if (s > 3.8) {

    let e;
    const o = (s - .7) / 2;
    e = a.x > a.y ? new THREE.Vector2(1, 0) : new THREE.Vector2(0, 1),
    Math.abs(l % 180) > 5  &&  e.rotateAround(new THREE.Vector2(0, 0), Math.PI * (l % 180) / 180);
    const i = new THREE.Vector2(n.x, n.y),
    g = i.clone().add(e.clone().multiplyScalar(o));
    let p = this._adjustPosition(g, t, -.75)  ||  g;
    const f = Object.assign(Object.assign({
    }, n), p),
m = i.clone().sub(e.clone().multiplyScalar(o));
p = this._adjustPosition(m, t, -.75)  ||  m;
const y = Object.assign(Object.assign({
}, n), p),
_ = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: f,
    height: r,
    ies: h
},
C = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: y,
    height: r,
    ies: h
};
u.push(_),
u.push(C)
}
return u
}
}
t.default = n
}
