/**
 * Module: module_13113
 * Original ID: 13113
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288),
n = o(3442);
class r extends i.default {

    _compute(e, t, o, i) {

        if (t.isCeilingFaceHidden()) return [];
        const r = e.getPosition(),
        a = this._adjustPosition(r, t, -.75)  ||  r,
        s = Object.assign(Object.assign({
        }, r), a),
    l = this.getDefaultHeight(t),
    {

        intensity: c,
        temperature: d,
        ies: h
    } = super.getDefaultLight(e, t, o),
u = e.getSize();
if (o.templateKey  ==  HSConstants.Render.TEMPLATE_NAME_V3.NIGHT  &&  u.z > t.getCeilingHeight() * HSConstants.RenderLight.SAFE_HEIGHT_SCALE) return [];
if (o.templateKey  ==  HSConstants.Render.TEMPLATE_NAME_V3.CHILLY_3  &&  u.z > t.getCeilingHeight() * HSConstants.RenderLight.SAFE_HEIGHT_SCALE) return [];
const g = [{

        type: HSCore.Model.LightTypeEnum.SpotLight,
        temperature: d,
        intensity: c,
        position: s,
        height: l,
        ies: h
    }],
p = Math.max(u.x, u.y);
if (p > 1.5) {

    let o,
    i = p / 2;
    const a = e.getRotation(),
    s = Math.abs(a % 180) > 2 ? THREE.Math.degToRad(a) : void 0;
    if (Math.abs(u.x - u.y) < .4  &&  e instanceof n.LightContentGroup) {

        const t = e.getOutline(),
        n = e.getChildren()[0].getOutline(),
        a = new THREE.Box2,
        l = new THREE.Box2;
        if (s) {

            let e = t.map((e => new THREE.Vector2(e.x, e.y).rotateAround(r, s)));
            a.setFromPoints(e),
            e = n.map((e => new THREE.Vector2(e.x, e.y).rotateAround(r, s))),
            l.setFromPoints(e)
        } else a.setFromPoints(t),
    l.setFromPoints(n);
    const c = a.getSize(),
    d = l.getSize();
    c.x > d.x + .2  &&  c.y > d.y + .2 ? c.x > c.y ? (o = new THREE.Vector2(1, 0), i = u.x / 2) : (o = new THREE.Vector2(0, 1), i = u.y / 2) : c.x > d.x + .2 ? (o = new THREE.Vector2(1, 0), i = u.x / 2) : (o = new THREE.Vector2(0, 1), i = u.y / 2)
} else o = u.x > u.y ? new THREE.Vector2(1, 0) : new THREE.Vector2(0, 1);
s  &&  o.rotateAround(new THREE.Vector2(0, 0), -s);
const f = new THREE.Vector2(r.x, r.y),
{

    distance: m
} = this.getClosestEdge(t, f, o);
void 0  ! ==   m  &&  m < .5 + i  &&  (i = m - .5);
const y = f.clone().add(o.clone().multiplyScalar(i));
let _ = this._adjustPosition(y, t, .75)  ||  y;
const C = Object.assign(Object.assign({
}, r), _),
S = f.clone().sub(o.clone().multiplyScalar(i));
_ = this._adjustPosition(S, t, .75)  ||  S;
const P = Object.assign(Object.assign({
}, r), _),
E = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: C,
    height: l,
    ies: h
},
M = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: d,
    intensity: c,
    position: P,
    height: l,
    ies: h
};
g.push(E),
g.push(M)
}
return g
}
}
t.default = r
}
