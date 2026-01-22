/**
 * Module: module_948664
 * Original ID: 948664
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(999944)),
i = a(n(684190));
(t.default = (0, o.default)((function e() {

    (0, i.default)(this, e)
}))).process = function(e, t) {

if (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CornerWindow)) {

    if (a = e.userFreeData.parameters) {

        var n = {

            XLength: HSCore.Util.Unit.ConvertToMeter(a.a.unit, a.a.value + a.c.value),
            YLength: HSCore.Util.Unit.ConvertToMeter(a.b.unit, a.b.value + a.d.value),
            ZLength: HSCore.Util.Unit.ConvertToMeter(a.height.unit, a.height.value)
        };
    Object.assign(e, n)
}
} else if (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.BayWindow)  &&  HSCore.Util.Content.isCornerWindow(e)) {

if (a = e.userFreeData.parameters) {

    n = {

        XLength: HSCore.Util.Unit.ConvertToMeter(a.a.unit, a.a.value),
        YLength: HSCore.Util.Unit.ConvertToMeter(a.b.unit, a.b.value),
        ZLength: HSCore.Util.Unit.ConvertToMeter(a.height.unit, a.height.value)
    };
Object.assign(e, n)
}
} else if (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.CornerFlatWindow)  &&  HSCore.Util.Content.isCornerWindow(e)) {

if (a = e.userFreeData.parameters) {

    n = {

        XLength: HSCore.Util.Unit.ConvertToMeter(a.b.unit, a.b.value),
        YLength: HSCore.Util.Unit.ConvertToMeter(a.c.unit, a.c.value),
        ZLength: HSCore.Util.Unit.ConvertToMeter(a.height.unit, a.height.value)
    };
Object.assign(e, n)
}
} else if (e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.POrdinaryWindow)  &&  HSCore.Util.Content.isCornerWindow(e)) {

var a;
if (a = e.userFreeData.parameters) {

    n = {

        XLength: HSCore.Util.Unit.ConvertToMeter(a.b.unit, a.b.value),
        YLength: HSCore.Util.Unit.ConvertToMeter(a.b.unit, .24),
        ZLength: HSCore.Util.Unit.ConvertToMeter(a.height.unit, a.height.value)
    };
Object.assign(e, n)
}
}
return e
}
}
