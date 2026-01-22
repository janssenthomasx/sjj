/**
 * Module: module_10973
 * Original ID: 10973
 */

(e, t, o) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(42288);
class n extends i.default {

    _compute(e, t, o, i) {

        if (t.isCeilingFaceHidden()) return [];
        const {

            x: n,
            y: r
        } = e.getSize(),
    {

        intensity: a,
        temperature: s,
        ies: l
    } = super.getDefaultLight(e, t, o);
if (o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.REALISTIC  ||  o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.GENERAL) return [];
const c = e.getSize();
return (o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.CHILLY_3  ||  o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.NATURE_3  ||  o.templateKey   == =  HSConstants.Render.TEMPLATE_NAME_V3.NIGHT)  &&  c.z > t.getCeilingHeight() * HSConstants.RenderLight.SAFE_HEIGHT_SCALE ? [] : n > 1  &&  n  <=  1.2  &&  r > 1  &&  r  <=  1.2 ? this._oneLight4SmallL(e, t, o, a, s, l) : r > 1 ? r  <=  1.5 ? this._oneLight4L(e, t, o, a, s, l) : this._manyLights4L(e, t, o, a, s, l) : n < 2 ? this._oneLightCase(e, t, o, a, s, l) : n  >=  2  &&  n  <=  2.5 ? this._twoLights2to2Point5(e, t, o, a, s, l) : n > 2.5  &&  n < 3 ? this._twoLights2Point5to3(e, t, o, a, s, l) : this._manyLightsLargerThan3(e, t, o, a, s, l)
}
_oneLightCase(e, t, o, i, r, a) {

    const s = e.getPosition(),
    l = e.getSize().y / 2 + n.offset,
    c = new THREE.Vector2(s.x, s.y),
    d = new THREE.Vector2;
    d.addVectors(c, e.frontForwardVec.multiplyScalar(l));
    const h = super.getDefaultLight(e, t, o);
    return h.position = {

        x: d.x,
        y: d.y,
        z: s.z
    },
h.intensity = i,
h.temperature = r,
h.ies = a,
[h]
}
_twoLights2to2Point5(e, t, o, i, r, a) {

    const s = e.getSize().x / 2 - .5,
    l = e.getSize().y / 2 + n.offset;
    return this._twoSymmetricLights(e, t, o, s, l, i, r, a)
}
_twoLights2Point5to3(e, t, o, i, r, a) {

    const s = e.getSize().y / 2 + n.offset;
    return this._twoSymmetricLights(e, t, o, .75, s, i, r, a)
}
_manyLightsLargerThan3(e, t, o, i, r, a) {

    const s = this._twoLights2to2Point5(e, t, o, i, r, a),
    l = e.getSize().x / 2 - .5,
    c = e.getSize().y / 2 + n.offset,
    d = e.getPosition(),
    h = new THREE.Vector2(d.x, d.y);
    (new THREE.Vector2).addVectors(h, e.frontForwardVec.multiplyScalar(c));
    const u = parseInt(String(l), 10),
    g = new THREE.Vector2(s[0].position.x, s[0].position.y),
    p = new THREE.Vector2(s[1].position.x, s[1].position.y);
    return this._manySymmetricLights(e, t, o, {

        pos: g,
        direction: "rightForwardVec"
    }, {

    pos: p,
    direction: "leftForwardVec"
}, u, i, r, a).concat(s)
}
_oneLight4L(e, t, o, i, r, a) {

    const s = e.getPosition(),
    l = new THREE.Vector2(s.x, s.y),
    c = new THREE.Vector2;
    c.addVectors(l, e.frontForwardVec.multiplyScalar(n.offset));
    const d = super.getDefaultLight(e, t, o);
    return d.position = {

        x: c.x,
        y: c.y,
        z: s.z
    },
d.intensity = i,
d.temperature = r,
d.ies = a,
[d]
}
_oneLight4SmallL(e, t, o, i, n, r) {

    const a = e.getPosition(),
    s = new THREE.Vector2(a.x, a.y),
    l = new THREE.Vector2;
    l.addVectors(s, e.frontForwardVec.multiplyScalar(.32)),
    l.addVectors(l, e.rightForwardVec.multiplyScalar(.32));
    const c = super.getDefaultLight(e, t, o);
    return c.position = {

        x: l.x,
        y: l.y,
        z: a.z
    },
c.intensity = i,
c.temperature = n,
c.ies = r,
[c]
}
_manyLights4L(e, t, o, i, r, a) {

    const s = e.getPosition(),
    {

        x: l
    } = e.getSize(),
c = e.getSize().y / 2 - n.lwidth,
d = new THREE.Vector2(s.x, s.y),
h = new THREE.Vector2;
h.addVectors(d, e.backForwardVec.multiplyScalar(c));
const u = [Object.assign(Object.assign({
    }, super.getDefaultLight(e, t, o)), {

    position: {

        x: h.x,
        y: h.y,
        z: s.z
    }
})];
let g = [];
if (l / 2 - 1 > n.lwidth) {

    const s = parseInt(String(l / 2 - n.lwidth), 10),
    c = h.clone(),
    d = h.clone();
    g = this._manySymmetricLights(e, t, o, {

        pos: c,
        direction: "leftForwardVec"
    }, {

    pos: d,
    direction: "rightForwardVec"
}, s, i, r, a)
}
return u.concat(g)
}
_twoSymmetricLights(e, t, o, i, n, r, a, s) {

    const l = e.getPosition(),
    c = new THREE.Vector2(l.x, l.y),
    d = new THREE.Vector2;
    d.addVectors(c, e.frontForwardVec.multiplyScalar(n));
    const h = new THREE.Vector2;
    h.addVectors(d, e.leftForwardVec.multiplyScalar(i));
    const u = new THREE.Vector2;
    return u.addVectors(d, e.rightForwardVec.multiplyScalar(i)),
    [Object.assign(Object.assign({
        }, super.getDefaultLight(e, t, o)), {

        position: {

            x: h.x,
            y: h.y,
            z: l.z
        },
    intensity: r,
    temperature: a,
    ies: s
}),
Object.assign(Object.assign({
}, super.getDefaultLight(e, t, o)), {

position: {

    x: u.x,
    y: u.y,
    z: l.z
},
intensity: r,
temperature: a,
ies: s
})]
}
_manySymmetricLights(e, t, o, i, n, r, a, s, l) {

    const c = [],
    d = e.getPosition();
    for (let h = 0; h < r; h++) i.pos.addVectors(i.pos, e[`${
            i.direction
        }`].multiplyScalar(1)),
n.pos.addVectors(n.pos, e[`${
        n.direction
    }`].multiplyScalar(1)),
c.push(Object.assign(Object.assign({
}, super.getDefaultLight(e, t, o)), {

position: {

    x: i.pos.x,
    y: i.pos.y,
    z: d.z
},
intensity: a,
temperature: s,
ies: l
})),
c.push(Object.assign(Object.assign({
}, super.getDefaultLight(e, t, o)), {

position: {

    x: n.pos.x,
    y: n.pos.y,
    z: d.z
},
intensity: a,
temperature: s,
ies: l
}));
return c
}
}
t.default = n,
n.offset = .2,
n.lShape = "armoire - L shaped",
n.lwidth = .8
}
