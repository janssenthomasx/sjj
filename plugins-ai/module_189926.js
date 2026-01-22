/**
 * Module: module_189926
 * Original ID: 189926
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
r = a(n(625580)),
l = n(635589),
s = n(904171),
c = n(518193),
u = n(323949);
t.default = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e), this._contentPropertyBarHandler = void 0, this._contentPropertyBarHandler = new s.ContentPropertyBarHandler
    }), [{

        key: "onPopulatePropertyBar",
        value: function(e) {

            var t = c.HSApp.App.getApp().environmentManager.activeEnvironmentId;
            if (t  ! ==   u.environment.ContentPartMaterialReplace) {

                var n = [u.environment.TPZZ, u.environment.TPZZCabinet];
                if (!(t  &&  n.includes(t)  &&  e  &&  Array.isArray(e.data)  &&  e.data.length > 0)) {

                    var a = c.HSApp.App.getApp().selectionManager.selected(!0);
                    if (![HSFPConstants.Environment.AddRoofEnv].includes(t)  &&  !a.some((function(e) {

                        return e instanceof l.HSCore.Model.NCustomizedParametricRoof
                    }))) {

                    if (a[0] instanceof l.HSCore.Model.Group)
                    if (a[0].members.find(this._isCustomizationContent)) return;
                    r.default.onPopulatePropertyBar(e), this._contentPropertyBarHandler.onPopulatePropertyBar(e)
                }
        }
}
}
}, {

key: "replaceNCustomizedMoldingType",
value: function(e) {

    this._contentPropertyBarHandler.replaceNCustomizedMoldingType(e)
}
}, {

key: "replaceCustomizedMoldingType",
value: function(e, t) {

    this._contentPropertyBarHandler.replaceCustomizedMoldingType(e, t)
}
}, {

key: "_isCustomizationContent",
value: function(e) {

    return l.HSCore.Util.Content.isCustomizationEntity(e)
}
}])
}()
}
