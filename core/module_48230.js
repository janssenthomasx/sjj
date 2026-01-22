/**
 * Module: module_48230
 * Original ID: 48230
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
        a = [],
        s = e.frontForwardVec,
        l = s.clone().rotateAround({

            x: 0,
            y: 0
        }, THREE.Math.degToRad(90)),
    c = e.getSize(),
    d = 1.5,
    {

        intensity: h,
        temperature: u,
        ies: g
    } = super.getDefaultLight(e, t, o);
if (this._isInCategory(["4909c460-b0f0-4cd1-af59-4898c310f3f5"], e)) {

    const e = new THREE.Vector2(n.x, n.y);
    let i = e.clone().add(l.clone().multiplyScalar(c.x / 2)),
    d = e.clone().sub(l.clone().multiplyScalar(c.x / 2));
    const p = e.clone().add(s.clone().multiplyScalar(c.y / 2)),
    {

        closestEdge: f,
        distance: m
    } = this.getClosestEdge(t, i, l);
if (f  &&  m < .6) {

    const e = .65 - m;
    i = i.sub(l.clone().multiplyScalar(e))
}
if ((o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  ||  o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.GENERAL)  &&  f  &&  m < .9) {

    const e = .65 - m;
    i = i.sub(l.clone().multiplyScalar(e))
}
const y = this.getClosestEdge(t, d, l);
if (y.closestEdge  &&  y.distance < .6) {

    const e = .65 - y.distance;
    d = d.add(l.clone().multiplyScalar(e))
}
if ((o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  ||  o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.GENERAL)  &&  y.closestEdge  &&  y.distance < .9) {

    const e = .65 - y.distance;
    d = d.add(l.clone().multiplyScalar(e))
} [i,
d,
p].forEach((e => {

const t = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: u,
    intensity: h,
    position: e,
    height: r,
    ies: g
};
a.push(t)
}))
} else if (this._isInCategory(["41ac92b5-5f88-46d0-a59a-e1ed31739154"], e)  ||  c.x  >=  d  &&  c.y  >=  d) {

const e = new THREE.Vector2(n.x, n.y);
let t = e.clone().sub(s.clone().multiplyScalar(c.y / 2 - .6));
o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (t = e.clone().sub(s.clone().multiplyScalar(c.y / 2 - .9))),
[t.clone().add(l.clone().multiplyScalar(c.x / 4)),
    t.clone().sub(l.clone().multiplyScalar(c.x / 4)),
    e.clone().add(s.clone().multiplyScalar(c.y / 2))].forEach((e => {

    const t = {

        type: HSCore.Model.LightTypeEnum.SpotLight,
        temperature: u,
        intensity: h,
        position: e,
        height: r,
        ies: g
    };
a.push(t)
}))
} else if (c.x  >=  d  ||  c.y  >=  d) {

const e = new THREE.Vector2(n.x, n.y);
let t,
i;
c.x - c.y > .4 ? (t = e.clone().add(l.clone().multiplyScalar(c.x / 2 - .6)), o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (t = e.clone().add(l.clone().multiplyScalar(c.x / 2 - .9))), i = e.clone().sub(l.clone().multiplyScalar(c.x / 2))) : (t = e.clone().sub(s.clone().multiplyScalar(c.y / 2 - .6)), o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (t = e.clone().sub(s.clone().multiplyScalar(c.y / 2 - .9))), i = e.clone().add(s.clone().multiplyScalar(c.y / 2)));
const d = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: u,
    intensity: h,
    position: t,
    height: r,
    ies: g
},
p = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: u,
    intensity: h,
    position: i,
    height: r,
    ies: g
};
a.push(d),
a.push(p)
} else a.push({

type: HSCore.Model.LightTypeEnum.SpotLight,
temperature: u,
intensity: h,
position: n,
height: r,
ies: g
});
return a
}
}
t.default = n
}
