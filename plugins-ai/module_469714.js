/**
 * Module: module_469714
 * Original ID: 469714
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
r = a(n(126007)),
l = a(n(474653)),
s = a(n(713688)),
c = a(n(690294));

function u(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function p() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (p = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n, a, i, r, l) {

        var s;
        return (0, o.default)(this, t),
        (s = u(this, t))._modelingData = e.modelingData,
        s._parameters = n,
        s._host = a,
        s._position = e.position,
        s._rotation = 0,
        s._outline = e.outline,
        s._hostPolygon = e.hostPolygon  ||  [],
        s
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this,
            t = HSApp.App.getApp(),
            n = t.catalogManager;
            return n.getAttribute("isScalable").then((function(t) {

                var a = t.values.find((function(e) {

                    return "true"   == =  e.value
                })),
            o = Object.assign({
            }, t, {

            values: [a]
        }),
    i = {

        id: "attr-createdBy",
        free: [adskUser.uid]
    },
r = {

    model3d: e._modelingData.webCADDocument,
    modelInfo: {

        unit: e._modelingData.unit,
        XLength: e._modelingData.XLength,
        YLength: e._modelingData.YLength,
        ZLength: e._modelingData.ZLength
    }
},
l = HSCore.Util.String.randomGUID(),
s = {

    id: l,
    productType: HSCatalog.ProductTypeEnum.Model,
    contentType: "".concat(HSCatalog.ContentTypeEnum.CustomizedContent, "/").concat("smart customized ceiling"),
    attributes: [o, i],
    free: JSON.stringify(r)
};
return n.getProductBySeekId(l, {

    data: s
}, HSCatalog.OriginalMetaCreatorType.Local, HSCatalog.MetaCreatorType.Generic)
})).then((function(n) {

var a = e._rotation;
n.defineExtendedFields({

    sizeRangeType: e._modelingData.sizeRangeType,
    parameters: e._parameters
});
var o = t.isMain2DViewActive(),
i = {

    ignoreSnapOffset: !0,
    defaultGround: o,
    lightingMatrixArrangedEnable: !!o  &&  void 0
};
n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_ForceKeepZAxis)  &&  (i.forceKeepZAxis = !0, i.constraintInRoom = !0);
var r = t.transManager,
l = r.createRequest(HSFPConstants.RequestType.AddProduct, [n, e._position, a, null, e._host]);
r.commit(l);
var s = l.result;
s._pamatricPath = e._outline, s._hostPolygon = e._hostPolygon, s.refreshBoundInternal();
var c = t.cmdManager.current;
return c  &&  c.type  &&  c.type   == =  HSFPConstants.CommandType.CreateParametricCeiling  &&  c.mgr.complete(c), s
}))
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "complete",
value: function() {

    var e, n, a, o, i;
    (e = t, n = "complete", a = this, o = 3, i = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), n, a), 2 & o  &&  "function"  ==  typeof i ? function(e) {

        return i.apply(a, e)
    } : i)([])
}
}, {

key: "getDescription",
value: function() {

    return "创建参数化吊顶"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.HardOperation
}
}])
}(HSApp.Cmd.Command)
}
