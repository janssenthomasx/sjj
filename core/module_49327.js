/**
 * Module: module_49327
 * Original ID: 49327
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288),
n = o(22777);
class r extends i.default {

    init() {

    }
_interested(e) {

    return !0
}
_compute(e, t, o, i) {

    if (o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.NIGHT) return [];
    if (t.isCeilingFaceHidden()) return [];
    if (o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.NATURE_3  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.CHILLY_3  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL) {

        const e = t.getSubPolygons();
        if (!e  ||  0   == =  e.length) return [];
        const i = t.getCeilingHeight() - n.CommonOptions.defaultGapToCeiling,
        r = [];
        return e.forEach((e => {

            const t = Math.abs(GeLib.PolygonUtils.getArea(e)),
            n = HSCore.Util.Room.getProperCenterPosition(e),
            a = 100 * Math.round(4 * t),
            s = this._buildLineSegments(e);
            let l = 0,
            c = 0;
            s[0].lines.forEach((e => {

                l  +=  Math.abs(e.p1.x - e.p0.x), c  +=  Math.abs(e.p1.y - e.p0.y)
            }));
        const d = new THREE.Vector2(l, c).normalize().angle(),
        h = e.map((e => e.clone().rotateAround({

            x: 0,
            y: 0
        }, d))),
    u = HSCore.Util.Math.getBounds(h),
    g = {

        type: HSCore.Model.LightTypeEnum.FlatLight,
        temperature: o.temperature,
        intensity: a,
        position: n,
        height: i,
        size: {

            width: .15 * u[2],
            length: .15 * u[3]
        },
    ies: void 0,
    XRotation: 0,
    YRotation: 0,
    ZRotation: d
};
r.push(g)
})),
r
} {

const e = t.getSubPolygons();
if (!e  ||  0   == =  e.length) return [];
const i = t.getCeilingHeight() - n.CommonOptions.defaultGapToCeiling,
r = [],
a = 6500;
return e.forEach((e => {

    let t = 2e3;
    const n = HSCore.Util.Math.getBounds(e),
    s = n[0],
    l = n[1],
    c = n[2],
    d = n[3];
    let h = .6 < c  &&  c < 1.5  &&  d > 1.5 ? 1 : Math.floor(c / 1.5),
    u = .6 < d  &&  d < 1.5  &&  c > 1.5 ? 1 : Math.floor(d / 1.5),
    g = .5;
    o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (t = 15e3, g = .3, h = .7 < c  &&  c < 1.5 ? 1 : Math.floor(c / 1.5), u = .7 < d  &&  d < 1.5 ? 1 : Math.floor(d / 1.5));
    const p = c / h,
    f = d / u,
    m = {

        type: HSCore.Model.LightTypeEnum.FlatLight,
        temperature: a,
        intensity: t,
        position: {

            x: 0,
            y: 0
        },
    height: i,
    size: {

        width: g,
        length: g
    },
ies: void 0,
XRotation: 0,
YRotation: 0,
ZRotation: 0
};
let y = 0;
for (; y < u;) {

    let t = _.cloneDeep(m);
    t.position.y = l + f * (y + .5);
    let o = 0;
    for (; o < h;) {

        t = _.cloneDeep(t), t.position.x = s + p * (o + .5);
        const i = [{

                x: t.position.x - g / 2,
                y: t.position.y - g / 2
            }, {

            x: t.position.x + g / 2,
            y: t.position.y - g / 2
        }, {

        x: t.position.x + g / 2,
        y: t.position.y + g / 2
    }, {

    x: t.position.x - g / 2,
    y: t.position.y + g / 2
}];
HSCore.Util.Math.isPolygonInSidePolygon(i, e, !0)  &&  r.push(t), o  +=  1
}
y  +=  1
}
})),
r
}
}
_buildLineSegments(e) {

    const t = [],
    o = e.slice();
    HSCore.Util.Math.isSamePoint(o[0], o[o.length - 1], .01)  ||  o.push(o[0]);
    for (let e = 0; e < o.length - 1; ++e) {

        const i = o[e],
        n = o[e + 1],
        r = new THREE.Vector2(n.x - i.x, n.y - i.y).length();
        r < .01  ||  t.push({

            p0: i,
            p1: n,
            length: r
        })
}
const i = new Map;
t.forEach((e => {

    const t = new THREE.Vector2(e.p1.x - e.p0.x, e.p1.y - e.p0.y);
    t.normalize();
    const o = Array.from(i.keys()).find((e => Math.abs(1 - Math.abs(e.dot(t))) < .01));
    if (o) {

        const n = i.get(o);
        n ? n.lines.push(e) : i.set(t, {

            lines: [e],
            totalLength: 0
        })
} else i.set(t, {

lines: [e],
totalLength: 0
})
}));
const n = Array.from(i.values());
return n.forEach((e => {

    e.totalLength = e.lines.reduce(((e, t) => e + t.length), 0)
})),
n.sort(((e, t) => t.totalLength - e.totalLength)),
n
}
_isValid(e, t, o) {

    if (o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.NATURE_3  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.CHILLY_3  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL) return super._isValid(e, t, o);
    let i = [];
    if (i = t.getPhysicalLights().filter((e => e.contentType()  &&  e.contentType().isTypeOf(HSConstants.RenderLight.CELLING_LIGHTING_CONTENT_TYPES))), o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (i = t.getPhysicalLights().filter((e => e.contentType()  &&  e.contentType().isTypeOf(HSConstants.RenderLight.CELLING_LIGHTING_WITHOUT_DOWNLIGHT_CONTENT_TYPES)))), 0   == =  i.length) return !0;
    let n = !0;
    const {

        position: r
    } = e;
if (r) {

    const t = new THREE.Vector2(r.x, r.y);
    n = !i.some((o => {

        const i = o.getPosition(),
        n = o.getSize();
        return new THREE.Vector2(i.x, i.y).sub(t).length() < e.size.length / 2 + Math.max(n.x, n.y) / 2
    }))
}
return n
}
}
t.default = r
}
