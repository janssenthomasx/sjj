/**
 * Module: MoldingSweepHelper
 * Original ID: 25678
 * Exports: ISweeperParent, MoldingSweepHelper
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.ISweeperParent = t.MoldingSweepHelper = void 0;
const i = o(30325),
n = o(38096);
Object.defineProperty(t, "ISweeperParent", {

    enumerable: !0,
    get: function () {

        return n.ISweeperParent
    }
});
const r = o(41861),
a = {

    assert(e, t, o, i) {

        e  ||  r.Logger.console.error(t, o, i)
    }
};
class s extends n.SweepHelper {

    getMoldingProfile(e, t, o = 0) {

        if (""   == =  t) return void a.assert(!1, "contentType无效", "zhouyang", "2020-12-28");
        const n = i.math.SVGParser.stringToPolyCurves(e);
        0   == =  n.length  &&  a.assert(!1, "SVGParser转换结果为空", "luolei", "2020-12-25");
        const r = n[0];
        if (0   == =  r.getAllCurves().length) return void a.assert(!1, "loop为空", "zhouyang", "2020-09-22");
        const s = r.getAllCurves(),
        l = s.map((e => e.getStartPt()));
        if (l.push(s[s.length - 1].getEndPt()), l.length < 2) return;
        l[0].equals({

            x: 0,
            y: 0
        })  ||  l[l.length - 1].equals({

        x: 0,
        y: 0
    })  ||  l.unshift(i.math.Vector2.O());
const c = [];
for (let e = 0; e < l.length; ++e) e   == =  l.length - 1 ? c.push(new i.math.Line2d(l[e], l[0])) : c.push(new i.math.Line2d(l[e], l[e + 1]));
const d = new i.math.Loop(c);
if (t.includes("cornice")) d.transform(i.math.Matrix3.makeMirror(i.math.Vector2.O(), i.math.Vector2.X()));
else if (t.includes("pocket")) {

    const e = r.getBoundingBox(),
    t = e.min.interpolated(e.max, .5);
    t.x > 0  &&  t.y > 0  &&  d.transform(i.math.Matrix3.makeMirror(i.math.Vector2.O(), i.math.Vector2.X()))
}
return d
}
calcMoldingProfileLoop(e) {

    const {

        profile: t,
        profileWidth: o,
        profileHeight: n,
        offsetX: r,
        offsetY: a,
        flip: s,
        flipX: l,
        flipY: c,
        contentType: d,
        pVersion: h,
        profileFlipX: u
    } = e,
g = null  !=  h ? h : 1e3;
if (""   == =  d) return;
const p = this.getMoldingProfile(t, d, g);
return p ? (p.transform(i.math.Matrix3.makeScale(i.math.Vector2.O(), new i.math.Vector2(o, n))), g  <=  1  &&  p.translate({

    x: r,
    y: a
}), u  &&  p.transform(i.math.Matrix3.makeMirror(i.math.Vector2.O(), i.math.Vector2.Y())), !u  &&  s ? p.transform(i.math.Matrix3.makeMirror(i.math.Vector2.O(), i.math.Vector2.Y()).preMultiply(i.math.Matrix3.makeRotate(i.math.Vector2.O(), i.math.CONST.PI_2))) : u  &&  s  &&  p.transform(i.math.Matrix3.makeMirror(i.math.Vector2.O(), i.math.Vector2.Y()).preMultiply(i.math.Matrix3.makeRotate(i.math.Vector2.O(), -i.math.CONST.PI_2))), c  &&  p.transform(i.math.Matrix3.makeMirror(i.math.Vector2.O(), i.math.Vector2.X())), l  &&  p.transform(i.math.Matrix3.makeMirror(i.math.Vector2.O(), i.math.Vector2.Y())), g > 1  &&  p.translate({

x: r,
y: a
}), p) : void 0
}
calcMoldingParameters(e, t, o, i) {

    const n = this.generateMaybeParams(o);
    for (const e of n) {

        const t = this.calcMoldingProfileLoop(e);
        r.Logger.console.log(null  ==  t ? void 0 : t.getAllCurves().map((e => [e.getStartPt(), e.getEndPt()])));
        const o = this.genShape3dsFrom2ds(t).map((e => e.transform(i.getLocalToWorldMatrix())));
        r.Logger.console.log(o)
    }
return n[0]
}
genShape3dsFrom2ds(e) {

    const t = [],
    o = e.getAllCurves();
    for (let e = 0; e < o.length; e++) {

        const n = o[e],
        r = n.getStartPt(),
        a = new i.math.Vector3(r.x, r.y, 0);
        if (t.push(a), e   == =  o.length - 1) {

            const e = n.getEndPt(),
            o = new i.math.Vector3(e.x, e.y, 0);
            t.push(o)
        }
}
return t
}
generateMaybeParams(e) {

    const t = e.profileWidth,
    o = e.profileHeight,
    i = e.offsetX,
    n = e.offsetY;
    return [{

            profile: e.profile,
            profileHeight: o,
            profileWidth: t,
            offsetX: i,
            offsetY: n,
            flip: !1,
            flipX: !1,
            flipY: !1,
            contentType: e.contentType
        },
    {

        profile: e.profile,
        profileHeight: t,
        profileWidth: o,
        offsetX: i,
        offsetY: n,
        flip: !1,
        flipX: !1,
        flipY: !1,
        contentType: e.contentType
    },
{

    profile: e.profile,
    profileHeight: o,
    profileWidth: t,
    offsetX: n,
    offsetY: i,
    flip: !1,
    flipX: !1,
    flipY: !1,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: t,
    profileWidth: o,
    offsetX: n,
    offsetY: i,
    flip: !1,
    flipX: !1,
    flipY: !1,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: o,
    profileWidth: t,
    offsetX: i,
    offsetY: n,
    flip: !0,
    flipX: !1,
    flipY: !1,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: t,
    profileWidth: o,
    offsetX: i,
    offsetY: n,
    flip: !0,
    flipX: !1,
    flipY: !1,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: o,
    profileWidth: t,
    offsetX: n,
    offsetY: i,
    flip: !0,
    flipX: !1,
    flipY: !1,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: t,
    profileWidth: o,
    offsetX: n,
    offsetY: i,
    flip: !0,
    flipX: !1,
    flipY: !1,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: o,
    profileWidth: t,
    offsetX: i,
    offsetY: n,
    flip: !1,
    flipX: !0,
    flipY: !1,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: t,
    profileWidth: o,
    offsetX: i,
    offsetY: n,
    flip: !1,
    flipX: !0,
    flipY: !1,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: o,
    profileWidth: t,
    offsetX: n,
    offsetY: i,
    flip: !1,
    flipX: !0,
    flipY: !1,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: t,
    profileWidth: o,
    offsetX: n,
    offsetY: i,
    flip: !1,
    flipX: !0,
    flipY: !1,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: o,
    profileWidth: t,
    offsetX: i,
    offsetY: n,
    flip: !1,
    flipX: !1,
    flipY: !0,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: t,
    profileWidth: o,
    offsetX: i,
    offsetY: n,
    flip: !1,
    flipX: !1,
    flipY: !0,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: o,
    profileWidth: t,
    offsetX: n,
    offsetY: i,
    flip: !1,
    flipX: !1,
    flipY: !0,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: t,
    profileWidth: o,
    offsetX: n,
    offsetY: i,
    flip: !1,
    flipX: !1,
    flipY: !0,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: o,
    profileWidth: t,
    offsetX: i,
    offsetY: n,
    flip: !0,
    flipX: !0,
    flipY: !1,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: t,
    profileWidth: o,
    offsetX: i,
    offsetY: n,
    flip: !0,
    flipX: !0,
    flipY: !1,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: o,
    profileWidth: t,
    offsetX: n,
    offsetY: i,
    flip: !0,
    flipX: !0,
    flipY: !1,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: t,
    profileWidth: o,
    offsetX: n,
    offsetY: i,
    flip: !0,
    flipX: !0,
    flipY: !1,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: o,
    profileWidth: t,
    offsetX: i,
    offsetY: n,
    flip: !1,
    flipX: !0,
    flipY: !0,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: t,
    profileWidth: o,
    offsetX: i,
    offsetY: n,
    flip: !1,
    flipX: !0,
    flipY: !0,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: o,
    profileWidth: t,
    offsetX: n,
    offsetY: i,
    flip: !1,
    flipX: !0,
    flipY: !0,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: t,
    profileWidth: o,
    offsetX: n,
    offsetY: i,
    flip: !1,
    flipX: !0,
    flipY: !0,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: o,
    profileWidth: t,
    offsetX: i,
    offsetY: n,
    flip: !0,
    flipX: !1,
    flipY: !0,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: t,
    profileWidth: o,
    offsetX: i,
    offsetY: n,
    flip: !0,
    flipX: !1,
    flipY: !0,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: o,
    profileWidth: t,
    offsetX: n,
    offsetY: i,
    flip: !0,
    flipX: !1,
    flipY: !0,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: t,
    profileWidth: o,
    offsetX: n,
    offsetY: i,
    flip: !0,
    flipX: !1,
    flipY: !0,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: o,
    profileWidth: t,
    offsetX: i,
    offsetY: n,
    flip: !0,
    flipX: !0,
    flipY: !0,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: t,
    profileWidth: o,
    offsetX: i,
    offsetY: n,
    flip: !0,
    flipX: !0,
    flipY: !0,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: o,
    profileWidth: t,
    offsetX: n,
    offsetY: i,
    flip: !0,
    flipX: !0,
    flipY: !0,
    contentType: e.contentType
},
{

    profile: e.profile,
    profileHeight: t,
    profileWidth: o,
    offsetX: n,
    offsetY: i,
    flip: !0,
    flipX: !0,
    flipY: !0,
    contentType: e.contentType
}]
}
static getInstance() {

    return this._moldingInstance  ||  (this._moldingInstance = new s),
    this._moldingInstance
}
}
t.MoldingSweepHelper = s
}
