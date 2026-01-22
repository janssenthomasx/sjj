/**
 * Module: NCPBkgWallBaseFGIDecorator
 * Original ID: 68620
 * Exports: NCPBkgWallBaseFGIDecorator
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.NCPBkgWallBaseFGIDecorator = void 0;
const i = o(55256),
n = o(7584);
class r extends n.NCParametricModelFGIDecorator {

    constructor(e) {

        super(e),
        this._model = e
    }
getUvTransform(e, t) {

    return this._getUvTransformV1(e, t)
}
getUvTransformV0(e, t) {

    return this._getUvTransformV0(e, t)
}
_getUvTransformV0(e, t) {

    const o = e.srcUvBox,
    n = {

        x: o.max.x - o.min.x,
        y: o.max.y - o.min.y
    },
r = this._getMaterialObj(t),
{

    rotation: a,
    tileSize_x: s,
    tileSize_y: l,
    offsetX: c,
    offsetY: d,
    scaleX: h,
    scaleY: u,
    fit: g
} = r,
p = new i.Matrix3;
let f = s,
m = l;
if (g) {

    f = n.x,
    m = n.y;
    const e = {

        x: -o.min.x,
        y: -o.min.y
    };
p.applyTranslate(e)
}
p.applyScale(i.Vector2.O(), {

    x: 1 / (h * f),
    y: 1 / (u * m)
});
const y = new i.Vector2(c / (h * f), d / (u * m));
if (a % 360) {

    const e = i.MathUtil.degreeToRadius(a);
    p.applyRotate(i.Vector2.O(), e),
    y.rotate(i.Vector2.O(), e)
}
return (c  ||  d)  &&  p.applyTranslate(y),
p
}
}
t.NCPBkgWallBaseFGIDecorator = r
}
