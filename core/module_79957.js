/**
 * Module: module_79957
 * Original ID: 79957
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288),
n = o(22777),
r = o(3442),
a = o(34991);
class s extends i.default {

    _compute(e, t, o, i) {

        if (t.isCeilingFaceHidden()) return [];
        const r = this._getContents(e),
        s = [];
        return r.forEach((e => {

            const i = e.getPosition(),
            r = e.frontForwardVec,
            l = e.getSize(),
            c = e.getHost();
            if (c  &&  c instanceof HSCore.Model.Wall) {

                const e = {

                    x: c.from.x,
                    y: c.from.y
                },
            t = {

                x: c.to.x,
                y: c.to.y
            },
        o = HSCore.Util.Math.getPerpendicularIntersect(i, e, t);
        new THREE.Vector2(i.x - o.x, i.y - o.y).dot(r) < 0  &&  r.negate()
    }
let d = i.z + l.z + .5;
const h = t.getCeilingHeight();
d > h - n.CommonOptions.defaultGapToCeiling  &&  (d = h - n.CommonOptions.defaultGapToCeiling);
const u = new THREE.Vector2(i.x, i.y);
if (u.add(r.clone().multiplyScalar(.3)), (0, a.isTemplateV3)(o.templateKey)) {

    const e = i.z + l.z / 2;
    if (e < h / 3 * 2) return;
    const t = {

        x: 0,
        y: 0,
        z: 0,
        XRotation: 0,
        YRotation: 0,
        ZRotation: 0
    },
n = THREE.Math.radToDeg(Math.atan(.3 / (d - e)));
HSCore.Util.Content.rotateAroundWorldAxis(t, new THREE.Vector3(1, 0, 0), n);
const a = 90 - THREE.Math.radToDeg(r.angle());
HSCore.Util.Content.rotateAroundWorldAxis(t, new THREE.Vector3(0, 0, 1), a);
let c = 1500;
const g = 5500;
o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (c = HSConstants.RenderLight.REALISTIC_DECORATE_SPOT_INTENSITY);
const p = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: g,
    intensity: c,
    position: u,
    height: d,
    ies: HSConstants.RenderLight.SPOT_LIGHT_NUM_4,
    XRotation: t.XRotation,
    YRotation: t.YRotation,
    ZRotation: t.ZRotation
};
s.push(p)
} else {

const e = -r.angle(),
t = 2 * Math.PI - THREE.Math.degToRad(10),
i = {

    type: HSCore.Model.LightTypeEnum.SpotLight,
    temperature: o.temperature,
    intensity: 1300,
    position: u,
    height: d,
    ies: HSConstants.RenderLight.SPOT_LIGHT_NUM_5,
    XRotation: 0,
    YRotation: t,
    ZRotation: e
};
s.push(i)
}
})),
s
}
_getContents(e) {

    const t = o => {

        const i = [];
        if (o instanceof r.LightContentGroup) {

            const o = e.getChildren();
            if (o  &&  Array.isArray(o)) {

                const e = o.map((e => t(e))).flat(2);
                i.push(...e)
            }
    } else i.push(o);
return i
},
o = t(e);
if (o.length < 2) return o;
o.sort(((e, t) => {

    const o = e.getPosition();
    return t.getPosition().z - o.z
}));
const i = [o.shift()];
return o.forEach((e => {

    const t = e.getSize().x,
    o = e.getPosition(),
    n = new THREE.Vector2(o.x, o.y);
    i.find((e => {

        const o = e.getSize().x,
        {

            x: i,
            y: r
        } = e.getPosition();
    return 2 * new THREE.Vector2(i, r).sub(n).length() + .2 < t + o
}))  ||  i.push(e)
})),
i
}
}
t.default = s
}
