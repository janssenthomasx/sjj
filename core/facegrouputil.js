/**
 * Module: FaceGroupUtil
 * Original ID: 74098
 * Exports: FaceGroupUtil
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.FaceGroupUtil = void 0;
const i = o(20198),
n = o(39078),
r = o(27974);
class a {

    static isFaceGroup(e) {

        const t = e.material;
        return a.isFaceGroupMixpaint(null  ==  t ? void 0 : t.mixpaint)
    }
static isFaceGroupMixpaint(e) {

    const t = null  ==  e ? void 0 : e.faceGroup;
    return !(!t  ||  !t.faceGroupId)
}
static getGroupFaces(e) {

    var t,
    o;
    const i = null   == =  (o = null   == =  (t = e.material)  ||  void 0   == =  t ? void 0 : t.mixpaint)  ||  void 0   == =  o ? void 0 : o.faceGroup;
    if (!i  ||  !i.faceGroupId) return [];
    const n = HSCore.Doc.getDocManager().activeDocument,
    r = i.getFaceIds(),
    a = [];
    return r.map((e => {

        const t = n.getEntityById(e);
        t  &&  a.push(t)
    })),
a
}
static faceGroupNeedClearRCP(e) {

    const t = n.MaterialUtil.isRCP(e),
    o = this.getGroupFaces(e).some((e => n.MaterialUtil.isRCP(e)  ! ==   t));
    return t  &&  o
}
static getFaceGroupTransform(e) {

    const t = e.material;
    if (t) return a.getFaceGroupTransformMixpaint(e.id, t.mixpaint)
}
static getFaceGroupTransformMixpaint(e, t) {

    if (t) return t.faceGroup.getTransformById(e)
}
static getPaveOutline(e, t) {

    let o;
    o = e instanceof HSCore.Model.Floor ? r.FloorMixpaintUtil.getFloorBackgroundWithOpening(e) : t ? HSCore.Util.Face.getFaceRcpBackground(e) : e.rawPath2d;
    const n = this.getFaceGroupTransform(e);
    return o = n  &&  !n.isIdentity() ? i.MathService.ins.transformedPath(o, n) : o,
    o
}
}
t.FaceGroupUtil = a
}
