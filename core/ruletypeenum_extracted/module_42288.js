/**
 * Module: module_42288
 * Original ID: 42288
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(22777);
t.default = class {

    constructor(e, t, o = 10) {

        this._contentTypes = [],
        this._categories = [],
        this._contentTypes = [],
        this._priority = o,
        this._categories = [],
        this._config = e,
        this._ruleType = t,
        this.init()
    }
visit(e, t, o, i) {

    if (!this._interested(e)) return null;
    let n = this._compute(e, t, o, i);
    if (!n  ||  !Array.isArray(n)  ||  0   == =  n.length) return [];
    if (n = n.filter((e => this._isValid(e, t, o))), n.forEach((e => {

        e.ruleType = this._ruleType
    })), e) {

    const t = e.contentType();
    n.forEach((e => {

        e.sourceContentType = t
    }))
}
return n
}
priority() {

    return this._priority
}
getRuleType() {

    return this._ruleType
}
setContentTypes(e) {

    e  &&  Array.isArray(e)  &&  (this._contentTypes = e)
}
setCategories(e) {

    e  &&  Array.isArray(e)  &&  (this._categories = e)
}
init() {

    this._config  &&  (this.setContentTypes(this._config.contentTypes), this.setCategories(this._config.categories))
}
_interested(e) {

    const t = e.contentType();
    if (!t  ||  !t.isTypeOf(this._contentTypes)) return !1;
    const o = e.getCategories();
    return !this._categories  ||  0   == =  this._categories.length  ||  !o  ||  0   == =  o.length  ||  void 0  ! ==   this._categories.find((e => o.includes(e)))
}
_isInCategory(e, t) {

    const o = t.getCategories();
    return !(!o  ||  0   == =  o.length)  &&  void 0  ! ==   e.find((e => o.includes(e)))
}
_compute(e, t, o, i) {

    return null
}
_adjustPosition(e, t, o) {

    const i = t.getGeometry(),
    n = HSCore.Util.Collision.OffsetPolygon([i], o)[0];
    if (!n) return null;
    if (HSCore.Util.Math.isPointInPolygon(e, n, !0, .01)) return null;
    const r = HSCore.Util.Math.closestPointToPolygon(e, n);
    return r ? Object.assign(Object.assign({
    }, e), r) : null
}
_isValid(e, t, o) {

    if (o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.NIGHT) {

        const o = t.getPhysicalLights().filter((e => e.contentType()  &&  (e.contentType().isTypeOf(HSConstants.RenderLight.CELLING_LIGHTING_CONTENT_TYPES)  ||  e.contentType().isTypeOf(HSConstants.RenderLight.DESK_LIGHTING_CONTENT_TYPES))));
        if (0   == =  o.length) return !0;
        let i = !0;
        const {

            position: n
        } = e;
    if (n) {

        const e = new THREE.Vector2(n.x, n.y);
        i = !o.some((t => {

            const o = t.getPosition(),
            i = t.getSize();
            return new THREE.Vector2(o.x, o.y).sub(e).length() < Math.max(i.x, i.y) / 2
        }))
}
return i
}
if (o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  ||  o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.GENERAL) {

    const o = t.getPhysicalLights();
    if (0   == =  o.length) return !0;
    let i = !0;
    const {

        position: n,
        height: r
    } = e;
if (n  &&  r) {

    let t = 0;
    t = e.type   == =  HSCore.Model.LightTypeEnum.FlatLight ? Math.max(e.size.length, e.size.width) / 2 : .3;
    const r = new THREE.Vector2(n.x, n.y);
    i = !o.some((e => {

        const o = e.getOutline(),
        i = HSCore.Util.Collision.OffsetPolygon([o], t);
        return !!HSCore.Util.Math.isPointInPolygon(r, i[0], !0, .1)
    }))
}
return i
} {

const o = t.getPhysicalLights();
if (0   == =  o.length) return !0;
const i = .4;
let n = !0;
const {

    position: r,
    height: a
} = e;
if (r  &&  a) {

    let t,
    a = i / 2;
    t = e.type   == =  HSCore.Model.LightTypeEnum.FlatLight ? Math.max(e.size.length, e.size.width) / 2 : .3,
    a  +=  t;
    const s = new THREE.Vector2(r.x, r.y);
    n = !o.some((e => {

        const t = e.getPosition(),
        o = new THREE.Vector2(t.x, t.y).sub(s).length();
        if (o < i) return !0;
        const n = e.getSize();
        return o < a + Math.max(n.x, n.y) / 2
    }))
}
return n
}
}
getDefaultHeight(e) {

    const t = e.getCeilingHeight();
    return t - i.CommonOptions.defaultGapToCeiling > i.CommonOptions.defaultHeight ? i.CommonOptions.defaultHeight : t - i.CommonOptions.defaultGapToCeiling
}
getDefaultLight(e, t, o) {

    const i = e.getPosition(),
    n = this.getDefaultHeight(t);
    let r = 1300,
    a = 6500,
    s = HSConstants.RenderLight.SPOT_LIGHT_NUM_5;
    return o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.NATURE_3  &&  (r = HSConstants.RenderLight.NATURE_3_SPOT_INTENSITY, a = HSConstants.RenderLight.NATURE_3_SPOT_TEMPERATURE, s = HSConstants.RenderLight.FILL_LIGHT_NUM_2),
    o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.NIGHT  &&  (r = HSConstants.RenderLight.NIGHT_SPOT_INTENSITY, a = HSConstants.RenderLight.NIGHT_SPOT_TEMPERATURE, s = HSConstants.RenderLight.FILL_LIGHT_NUM_1),
    o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.CHILLY_3  &&  (r = HSConstants.RenderLight.CHILLY_3_SPOT_INTENSITY, a = HSConstants.RenderLight.CHILLY_3_SPOT_TEMPERATURE, s = HSConstants.RenderLight.FILL_LIGHT_NUM_2),
    o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  &&  o.templateKey  ! ==   HSConstants.Render.TEMPLATE_NAME_V3.GENERAL  ||  (r = HSConstants.RenderLight.REALISTIC_SPOT_INTENSITY, a = HSConstants.RenderLight.REALISTIC_SPOT_TEMPERATURE, s = HSConstants.RenderLight.FILL_LIGHT_NUM_2),
    {

        type: HSCore.Model.LightTypeEnum.SpotLight,
        temperature: a,
        intensity: r,
        position: i,
        height: n,
        ies: s
    }
}
getClosestEdge(e, t, o) {

    const i = e.getEdges().filter((e => {

        const t = e.p1.clone().sub(e.p0).normalize();
        return Math.abs(t.dot(o)) < .1
    }));
let n,
r = 0;
return i.forEach((e => {

    const o = HSCore.Util.Math.closestDistanceToSegment(t, e.p0, e.p1);
    (void 0   == =  r  ||  o < r)  &&  (r = o, n = e)
})),
{

    closestEdge: n,
    distance: r
}
}
}
}
