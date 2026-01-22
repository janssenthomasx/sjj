/**
 * Module: module_24454
 * Original ID: 24454
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getContentsSVGAttributes = function e(t) {

    return t.reduce((function(t, n) {

        var o;
        if (a.HSCore.Util.Content.isGenerateModel(n)) return t;
        if (!n  ||  n.isFlagOn(a.HSCore.Model.EntityFlagEnum.removed)  ||  n.isFlagOn(a.HSCore.Model.EntityFlagEnum.hidden)) o = {

            left: 0,
            top: 0,
            width: 0,
            height: 0,
            rotation: 0
        };
    else {

        var i = HSApp.View.SVG.Util.buildSVGContentBound(n),
        r = HSApp.View.SVG.Util.buildSVGContentClipBound(n);
        o = r ? Object.assign(r, {

            rotation: n.rotation
        }) : i
}
return t.push(o), n.instanceOf(HSConstants.ModelClass.NgGroup)  &&  (t = t.concat(e(n.members))), t
}), [])
};
var a = n(635589)
}
