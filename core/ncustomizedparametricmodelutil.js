/**
 * Module: NCustomizedParametricModelUtil
 * Original ID: 86260
 * Exports: NCustomizedParametricModelUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCustomizedParametricModelUtil = void 0;
const i = o(55256),
n = o(47264),
r = o(14269),
a = o(82625),
s = o(28394);
t.NCustomizedParametricModelUtil = class {

    static unZipDocFile(e) {

        var t,
        o;
        if (null   == =  (t = null  ==  e ? void 0 : e.doc)  ||  void 0   == =  t ? void 0 : t.length) return e;
        if (!(null   == =  (o = null  ==  e ? void 0 : e.zippedDoc)  ||  void 0   == =  o ? void 0 : o.length)) return e;
        const i = Object.assign({
        }, e);
    return i.doc = e.zippedDoc.map((([e, t, o]) => o.map((o => {

        const i = {

            _ctor_: e
        };
    return o.forEach((([e, o]) => {

        i[t[e]] = o
    })), i
})))).flat(),
i
}
static getDistanceToWall(e) {

    let t = 0;
    const o = new i.Vector3(e),
    a = HSCore.Util.Content.getHostedFace(e);
    if (!a) return t;
    const s = HSCore.Paint.PaintsUtil.getFaceGeometry2D(a, !0);
    if (!s) return t;
    const l = s.convert3dMatrix;
    if (!l) return t;
    const c = (new i.Matrix4).fromArray(l.toArray());
    if (a instanceof n.Floor  ||  a instanceof r.Ceiling) t = 0;
    else {

        const i = c.inverse();
        if (!i) return t;
        t = o.transform(i).z - e.YSize / 2
    }
return t = Math.round(1e3 * t) / 1e3,
t
}
static getPosByDistanceToWall(e, t) {

    const o = HSCore.Util.Content.getHostedFace(e);
    if (o  &&  o instanceof a.Face  &&  !(o instanceof r.Ceiling  ||  o instanceof n.Floor)) {

        const n = HSCore.Paint.PaintsUtil.getFaceGeometry2D(o, !0);
        if (!n) return;
        const r = n.convert3dMatrix;
        if (r) {

            const o = new i.Vector3(e),
            n = (new i.Matrix4).fromArray(r.toArray()),
            a = n.inversed();
            if (!a) return;
            const s = o.transform(a),
            l = t;
            return s.z = l + e.YSize / 2,
            s.transform(n)
        }
}
}
static onParamsChangedCallback(e, t, o) {

    s.PmWallSDK.onParamsChangedCallback(e, t, o)
}
static findMoldingNodeByEid(e, t) {

    if (e.children)
    for (const o of e.children) {

        const e = this.findMoldingNodeByEid(o, t);
        if (e) return e
    }
const o = e;
if (o.moldingId  &&  o.moldingId   == =  t) return o
}
static findLightSlotNodeByEid(e, t) {

    if (e.children)
    for (const o of e.children) {

        const e = this.findLightSlotNodeByEid(o, t);
        if (e) return e
    }
const o = e;
if (o.slotId  &&  o.slotId   == =  t) return o
}
}
}
