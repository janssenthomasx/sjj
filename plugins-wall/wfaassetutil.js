/**
 * Module: WFAAssetUtil
 * Original ID: 153837
 * Exports: WFAAssetUtil
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.WFAAssetUtil = void 0;
var a = i(n(796219)),
o = i(n(751224)),
r = i(n(684190)),
l = i(n(999944)),
s = n(815362),
c = n(518193),
u = n(635589);
t.WFAAssetUtil = function() {

    function e() {

        (0, r.default)(this, e)
    }
return (0, l.default)(e, null, [{

        key: "handleAssemblyAssets",
        value: (n = (0, o.default)(a.default.mark((function t(n) {

            var i, o, r, l, s, c;
            return a.default.wrap((function(t) {

                for (;;) switch (t.prev = t.next) {

                    case 0:
                    return i = [], o = [], r = [], l = [u.HSCatalog.ContentTypeEnum.BackgroundWallUnit, u.HSCatalog.ContentTypeEnum.BackgroundWallSubpart, u.HSCatalog.ContentTypeEnum.SmartCustomizedBackgroundWall, u.HSCatalog.ContentTypeEnum.ParamBackgroundWall], n.forEach((function(e) {

                        e.meta  &&  (e.meta.contentType.isTypeOf(u.HSCatalog.ContentTypeEnum.ext_window)  ||  u.HSCore.Util.Content.isParametricWindow(e.meta) ? i.push(e) : e.meta.contentType.isTypeOf(l) ? r.push(e) : e.meta.contentType.isTypeOf([u.HSCatalog.ContentTypeEnum.Door, u.HSCatalog.ContentTypeEnum.PODoor])  &&  o.push(e))
                    })), s = {

                    ncpBgWallAssets: r,
                    windowAssets: i,
                    doorAssets: o
                }, c = e._preloadAssetsMeta(s), t.abrupt("return", c.then((function() {

                return e._sortAssets(s)
            })));
        case 1:
        case "end":
        return t.stop()
    }
}), t)
}))), function(e) {

return n.apply(this, arguments)
})
}, {

key: "_preloadAssetsMeta",
value: (t = (0, o.default)(a.default.mark((function e(t) {

    var n, i, o, r, l, s, d;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            if (n = t.ncpBgWallAssets, i = t.windowAssets, o = t.doorAssets, r = n.map((function(e) {

                return c.HSApp.Util.NCustomizedFeatureModel.loadMetaRecursively(e.seekId)
            })), l = function(e) {

            u.HSCore.Model.NCPBackgroundWallBaseDecorator.getRecordSeekIdsByRecordData(e.recordData).forEach((function(e) {

                var t = c.HSApp.App.getApp().catalogManager.getProductBySeekId(e);
                r.push(t)
            }))
    }, s = function(e) {

    var t = [];
    e.recordData.openingType   == =  HSConstants.Constants.OpeningType ? t = u.HSCore.Model.OpeningDecorator.getAllSeekIds(e.recordData) : e.recordData.openingType   == =  HSConstants.Constants.ParametricOpeningType  &&  (t = u.HSCore.Model.PODecorator.getAllSeekIds(e.recordData), r.push(u.HSCore.Model.ParametricOpening.preFetchDependentMeta(e.meta))), t.forEach((function(e) {

        var t = c.HSApp.App.getApp().catalogManager.getProductBySeekId(e);
        r.push(t)
    }))
}, n.forEach(l), o.forEach(s), i.forEach(s), u.HSCore.Model.NCustomizedParametricModel.defaultMoldingMeta) {

e.next = 2;
break
}
return e.next = 1, c.HSApp.App.getApp().catalogManager.getProductBySeekId(HSFPConstants.Constants.PARAMETRIC_MODEL_DEFAULT_MOLDING_SEEKID);
case 1:
d = e.sent, u.HSCore.Model.NCustomizedParametricCeiling.cacheMoldingMeta(d);
case 2:
return e.abrupt("return", Promise.all(r).then((function() {

    return !0
})));
case 3:
case "end":
return e.stop()
}
}), e)
}))), function(e) {

return t.apply(this, arguments)
})
}, {

key: "_sortAssets",
value: function(e) {

    var t = s.Vector3.readonlyO(),
    n = e.ncpBgWallAssets,
    i = e.windowAssets,
    a = e.doorAssets,
    o = function(e, n) {

        return new s.Vector3(e.position).distanceTo(t) - new s.Vector3(n.position).distanceTo(t)
    };
return i.sort(o), a.sort(o), {

    ncpBgWallAssets: n,
    windowAssets: i,
    doorAssets: a
}
}
}]);
var t,
n
}()
}
