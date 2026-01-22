/**
 * Module: module_408125
 * Original ID: 408125
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = n(635589);
(t.default = function() {

    return (0, i.default)((function e() {

        (0, a.default)(this, e)
    }), null, [{

        key: "getFurnitureInfo",
        value: function(e) {

            var t = e.seekId,
            n = e.contentType,
            o = e.metadata,
            a = e.XSize,
            i = e.YSize,
            l = e.ZSize,
            s = e.XScale,
            c = e.YScale,
            u = e.ZScale,
            d = e.x,
            p = e.y,
            g = e.XRotation,
            m = e.YRotation,
            h = e.rotation,
            f = e.z;
            return e instanceof r.HSCore.Model.ParametricOpening  &&  e.contentType.isTypeOf(r.HSCatalog.ContentTypeEnum.BayWindow)  &&  (f = e.getHoleZ()), [{

                    id: t,
                    type: n.getTypeString(),
                    style: o.productStyle,
                    size: [a, i, l],
                    scale: [s, c, u],
                    position: [d, p, f],
                    rotation: [g, m, h]
                }]
    }
}, {

key: "isDefaultEnv",
value: function() {

    return HSApp.App.getApp().isUnderDefaultEnvironment()
}
}, {

key: "prepareRecommendData",
value: function(e, t, n) {

    var o = this.getFurnitureInfo(t);
    return {

        id: "".concat(e.roomType, "-").concat(e.id),
        type: e.roomType  ||  "",
        style: n,
        area: r.HSCore.Util.Room.getArea(e),
        furniture_info: o
    }
}
}])
}()).isContentExist = function(e) {

return e.some((function(e) {

    return e  &&  e.isFlagOn  &&  !e.isFlagOn(r.HSCore.Model.EntityFlagEnum.removed)
}))
}
}
