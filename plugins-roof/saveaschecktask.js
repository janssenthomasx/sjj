/**
 * Module: SaveAsCheckTask
 * Original ID: 923755
 * Exports: SaveAsCheckTask
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.SaveAsCheckTask = void 0;
var r = a(n(796219)),
o = a(n(751224)),
i = a(n(684190)),
s = a(n(999944)),
l = n(90850),
u = a(n(967752)),
c = n(518193);
t.SaveAsCheckTask = function() {

    return (0, s.default)((function e() {

        (0, i.default)(this, e), this.signal = void 0, this.signal = new l.Signal(this)
    }), [{

        key: "execute",
        value: (e = (0, o.default)(r.default.mark((function e(t, n) {

            var a, o, i, s, l, d, p, f, g;
            return r.default.wrap((function(e) {

                for (;;) switch (e.prev = e.next) {

                    case 0:
                    return i = c.HSApp.App.getApp(), s = u.default.getDesignId(i), l = u.default.isOwner()  ||  c.HSApp.EditStatus.ENUM_EDIT_MODEL.EDIT   == =  c.HSApp.EditStatus.EditStatusManager.getInstance().status, d = t.isSaveas, this.signal.dispatch({

                        processType: "check-owner",
                        data: {

                            designID: s,
                            adaId: null   == =  (a = adskUser)  ||  void 0   == =  a ? void 0 : a.adaId,
                            guid: null   == =  (o = adskUser)  ||  void 0   == =  o ? void 0 : o.guid
                        }
                }), s  &&  !l  &&  (this.signal.dispatch({

                processType: "isOwner",
                data: {

                    designID: s,
                    adaId: null   == =  (p = adskUser)  ||  void 0   == =  p ? void 0 : p.adaId,
                    guid: null   == =  (f = adskUser)  ||  void 0   == =  f ? void 0 : f.guid
                }
        }), d = !0), g = c.HSApp.Util.Url.getQueryStrings(), ["publicdesign", "eadesign"].includes(g.designType)  &&  (d = !1, this.signal.dispatch({

        processType: "designTypeCheck",
        data: g.designType
    }), i.designMetadata.set("designId", "")), t.isSaveas = d, e.abrupt("return", {

    status: "success"
});
case 1:
case "end":
return e.stop()
}
}), e, this)
}))), function(t, n) {

return e.apply(this, arguments)
})
}]);
var e
}()
}
