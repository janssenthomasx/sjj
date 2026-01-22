/**
 * Module: RenderDoubleSlider
 * Original ID: 131849
 * Exports: RenderDoubleSlider
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.RenderDoubleSlider = void 0;
var o = a(n(196406)),
i = a(n(444824)),
r = a(n(292484));
t.default = (0, o.default)({

    positiveOnly: !0,
    reciveData: function(e) {

        return _.get(e, "detail.value", 0)
    }
})(i.default),
t.RenderDoubleSlider = (0, o.default)({

    positiveOnly: !1
})(r.default)
}
