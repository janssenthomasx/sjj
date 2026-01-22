/**
 * Module: module_92141
 * Original ID: 92141
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288),
n = o(53557),
r = o(34991);
class a extends i.default {

    init() {

    }
_interested(e) {

    return !0
}
_compute(e, t, o, i) {

    if (t.isCeilingFaceHidden()) return [];
    if (!(0, r.isTemplateV3)(o.templateKey)) return [];
    const a = t.getRoomOpenings();
    if (!a  ||  0   == =  a.length) return [];
    const s = [];
    return a.forEach((e => {

        if (i.openingLightMap.has(e)) return;
        if (e.isFlagOn(HSCore.Model.EntityFlagEnum.hidden)) return;
        if (e.isFlagOn(HSCore.Model.EntityFlagEnum.removed)) return;
        const t = e.XLength * e.XScale,
        r = e.YLength * e.YScale,
        a = e.ZLength * e.ZScale,
        l = {

            width: t - .5,
            length: a - .5
        };
    let c = 0;
    e instanceof HSCore.Model.Door  &&  (l.width = t - .2);
    const d = (0, n.getOpeningLine)(e);
    if (!d) return;
    const h = d.pdir;
    if (e instanceof HSCore.Model.Window  ||  e instanceof HSCore.Model.Parametrization.WindowHole) {

        const t = e.getHost();
        if (t  &&  t instanceof HSCore.Model.Wall) {

            const e = t.contents  ||  {
            },
        o = Object.values(e).find((e => e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.Curtain)));
        if (o) {

            c  +=  o.YSize;
            const e = {

                x: o.x,
                y: o.y,
                z: o.z
            },
        t = d.from,
        i = d.to,
        n = HSCore.Util.Math.getPerpendicularIntersect(e, t, i);
        new THREE.Vector2(e.x - n.x, e.y - n.y).dot(h) < 0  &&  h.negate()
    }
}
}
let u = 4e3,
g = 6500;
const p = e instanceof HSCore.Model.Door  ||  e instanceof HSCore.Model.Hole,
f = new THREE.Vector2(e.x, e.y);
f.add(h.setLength(r / 2 + c + .01));
let m = THREE.Math.radToDeg(h.angle());
if (m  +=  90, m > 180  &&  (m  -=  360), t * a < 1) return;
o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (u = 6e3), o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.NIGHT  &&  (u = 500, g = 6500, HSCore.Util.Opening.isOutsideOpening(e)  &&  (g = 8500), (e instanceof HSCore.Model.Door  ||  e instanceof HSCore.Model.Hole)  &&  (u = 2e3)), o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.CHILLY_3  &&  (g = 6500, HSCore.Util.Opening.isOutsideOpening(e)  &&  (g = 7500));
const y = {

    type: HSCore.Model.LightTypeEnum.FlatLight,
    temperature: g,
    intensity: u,
    position: f,
    height: e.z + a / 2,
    size: l,
    XRotation: 90,
    YRotation: m,
    ZRotation: 0,
    double_flat: p
};
i.openingLightMap.set(e, y), s.push(y)
})),
s
}
_isValid(e, t, o) {

    return !0
}
}
t.default = a
}
