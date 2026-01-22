/**
 * Module: module_219976
 * Original ID: 219976
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = n(936885),
l = n(635589);
t.default = function() {

    function e() {

        (0, o.default)(this, e)
    }
return (0, i.default)(e, null, [{

        key: "build",
        value: function(t) {

            var n = HSApp.App.getApp().floorplan,
            a = e._toProductMini(t);
            return a.area = HSApp.Util.UnitFormater.toAreaDisplayString(t.roomArea, n.displayAreaUnit, n.displayAreaPrecisionDigits, !0), a.roomStyleName = r.Utils.getRoomNameAttribute("roomStyleAttribute", t.roomStyle), a.roomTypeName = r.Utils.getRoomNameAttribute("roomTypeAttribute", t.roomType), a.roomId = t.roomId, a.models = t.models, a
        }
}, {

key: "_toProductMini",
value: function(e) {

    return {

        id: e.modelCollocationId,
        name: e.name,
        description: e.description,
        image: e.coverUrl,
        status: e.onlineStatus,
        contentType: new l.HSCatalog.ContentType(l.HSCatalog.ContentTypeEnum.ModelCollocation),
        isMiniProduct: !1,
        canCustomized: !1
    }
}
}])
}()
}
