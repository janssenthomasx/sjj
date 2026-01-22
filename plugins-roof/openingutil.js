/**
 * Module: OpeningUtil
 * Original ID: 333824
 * Exports: OpeningUtil
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.OpeningUtil = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(635589);
t.OpeningUtil = function() {

    return (0, o.default)((function e() {

        (0, r.default)(this, e)
    }), null, [{

        key: "isSupportedRoofOpening",
        value: function(e) {

            return e instanceof i.HSCore.Model.Window ? !e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.BayWindow) : e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.POOrdinaryWindow)  ||  e.contentType.isTypeOf(HSCatalog.ContentTypeEnum.POFloorBasedWindow)
        }
}, {

key: "getDefaultHeight",
value: function(e) {

    if (e instanceof i.HSCore.Model.ParametricOpening) {

        var t = 1,
        n = e.metadata,
        a = i.HSCore.Model.ParametricOpening.getWindowType(n);
        return "L"   == =  a ? n.contentType.isTypeOf("ordinary window") ? t = 1 : n.contentType.isTypeOf("floor-based window") ? t = .2 : n.contentType.isTypeOf("bay window") ? t = .6 : n.contentType.isTypeOf("single door")  ||  n.contentType.isTypeOf("door window") ? t = 0 : n.contentType.isTypeOf("special - shaped bay window") ? t = 1 : n.contentType.isTypeOf("component")  ||  n.contentType.isTypeOf("door plate") : "LL"   == =  a ? n.contentType.isTypeOf("corner window") ? t = 1 : n.contentType.isTypeOf("corner bay window") ? t = .6 : n.contentType.isTypeOf("component") : "LLL"   == =  a ? n.contentType.isTypeOf("inner bay window")  &&  (t = 0) : "A"   == =  a  &&  n.contentType.isTypeOf("curved bay window")  &&  (t = 1), t
    }
var r = e.metadata,
o = i.HSCore.Doc.getDocManager().activeDocument.scene.activeLayer,
s = r  &&  r.defaultHeight  ||  0,
l = r  &&  r.contentType;
return i.HSCore.Util.Math.nearlyEquals(0, s)  &&  l  &&  (l.isTypeOf(HSCatalog.ContentTypeEnum.ext_Ventilation) ? s = HSConstants.Constants.DEFAULT_VENTILATION_Z : l.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingAttached)  &&  (s = o.height - r.ZLength)), s
}
}])
}()
}
