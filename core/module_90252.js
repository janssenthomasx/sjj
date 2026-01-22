/**
 * Module: module_90252
 * Original ID: 90252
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
    u = [];
    if (s  <=  2) {

        const e = this._adjustPosition(n, t, -.75)  ||  {
        },
    o = Object.assign(Object.assign({
    }, n), e),
i = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: o,
    height: r,
    ies: h
};
u.push(i)
} else if (s < 3) {

let e,
o = s / 4;
e = a.x > a.y ? new THREE.Vector2(1, 0) : new THREE.Vector2(0, 1),
Math.abs(l % 180) > 5  &&  e.rotateAround(new THREE.Vector2(0, 0), Math.PI * (l % 180) / 180);
const i = new THREE.Vector2(n.x, n.y),
{

    distance: g
} = this.getClosestEdge(t, i, e);
void 0  ! ==   g  &&  g < .5 + o  &&  (o = g - .5);
const p = i.clone().add(e.clone().multiplyScalar(o));
let f = this._adjustPosition(p, t, -.75)  ||  p;
const m = Object.assign(Object.assign({
}, n), f),
y = i.clone().sub(e.clone().multiplyScalar(o));
f = this._adjustPosition(y, t, -.75)  ||  y;
const _ = Object.assign(Object.assign({
}, n), f),
C = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: m,
    height: r,
    ies: h
},
S = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: _,
    height: r,
    ies: h
};
u.push(C),
u.push(S)
} else if (s < 3.8) {

let e = this._adjustPosition(n, t, .75)  ||  {
};
const o = Object.assign(Object.assign({
}, n), e),
i = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: o,
    height: r,
    ies: h
};
let g;
u.push(i);
let p = s / 2 - .35;
g = a.x > a.y ? new THREE.Vector2(1, 0) : new THREE.Vector2(0, 1),
Math.abs(l % 180) > 5  &&  g.rotateAround(new THREE.Vector2(0, 0), Math.PI * (l % 180) / 180);
const f = new THREE.Vector2(n.x, n.y),
{

    distance: m
} = this.getClosestEdge(t, f, g);
void 0  ! ==   m  &&  m < .5 + p  &&  (p = m - .5);
const y = f.clone().add(g.clone().multiplyScalar(p));
e = this._adjustPosition(y, t, -.75)  ||  y;
const _ = Object.assign(Object.assign({
}, n), e),
C = f.clone().sub(g.clone().multiplyScalar(p));
e = this._adjustPosition(C, t, -.75)  ||  C;
const S = Object.assign(Object.assign({
}, n), e),
P = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: _,
    height: r,
    ies: h
},
E = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: S,
    height: r,
    ies: h
};
u.push(P),
u.push(E)
} else {

let e;
e = a.x > a.y ? new THREE.Vector2(1, 0) : new THREE.Vector2(0, 1),
Math.abs(l % 180) > 5  &&  e.rotateAround(new THREE.Vector2(0, 0), Math.PI * (l % 180) / 180);
const o = [],
i = (s - .7) / 6,
g = new THREE.Vector2(n.x, n.y),
p = g.clone().add(e.clone().multiplyScalar(i));
o.push(p);
const {

    distance: f
} = this.getClosestEdge(t, g, e);
let m = 3 * i;
void 0  ! ==   f  &&  f < .5 + m  &&  (m = f - .5);
const y = g.clone().add(e.clone().multiplyScalar(m));
o.push(y);
const _ = g.clone().sub(e.clone().multiplyScalar(i));
o.push(_);
const C = g.clone().sub(e.clone().multiplyScalar(m));
o.push(C),
o.forEach((e => {

    const t = Object.assign(Object.assign({
    }, n), e),
o = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: t,
    height: r,
    ies: h
};
u.push(o)
}))
}
return u
}
}
t.default = n
}
