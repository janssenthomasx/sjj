/**
 * Module: ChangeDoorStoneRequest
 * Original ID: 955596
 * Exports: ChangeDoorStoneRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.ChangeDoorStoneRequest = void 0;
var o = a(n(796219)),
i = a(n(751224)),
r = a(n(416996)),
l = a(n(684190)),
s = a(n(999944)),
c = a(n(126007)),
d = a(n(474653)),
u = a(n(690294));

function p(e, t, n) {

    return t = (0, d.default)(t),
    (0, c.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, d.default)(e).constructor) : t.apply(e, n))
}

function g() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (g = function() {

    return !!e
})()
}
t.ChangeDoorStoneRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, l.default)(this, t),
        (a = p(this, t))._opening = e,
        a._materialData = n,
        a
    }
return (0, u.default)(t, e),
(0, s.default)(t, [{

        key: "onCommit",
        value: function() {

            this._changeDoorStone(this._materialData)
        }
}, {

key: "onUndo",
value: function() {

    this._changeDoorStone(this._savedMaterial)
}
}, {

key: "onRedo",
value: function() {

    this._changeDoorStone(this._savedMaterial)
}
}, {

key: "_changeDoorStone",
value: function(e) {

    var t = this._opening;
    this._savedMaterial = t.getBottomFaceMaterial(), t.setBottomFaceMaterial(e)
}
}])
}(HSCore.Transaction.Request),
t.default = function(e, t) {

    return function(n) {

        var a = (0, r.default)(n, 1)[0],
        l = {

            types: HSCatalog.CategoryTypeEnum.ext_doorThreshold,
            customerCategories: [t.PanelId.Recent,
                t.PanelId.UploadModel]
        };
    if (HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID) {

        var s = [{

                categoryType: HSCatalog.CategoryTypeEnum.Filter2D,
                filters: {
                },
            sceneType: HSApp.Catalog.DataConfig.SceneType.Material
        }];
s[0].filters[HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_ID] = HSApp.PartnerConfig.PRODUCTS_IS_2D_MODEL_ATTR_VALUE,
l.optionFilters = s
}
var c = {

    productSelectedHandler: function(e, t) {

        var n = HSCore.Material.Manager.instance();
        n.getMetaData(e.seekId)  ||  n.setMetaData(e);
        var r = a.bottomFaceMaterial;
        if (!r  ||  !r.isSame(e)) {

            e = HSCore.Material.Util.getMaterialData(e);
            var l = function() {

                var e = (0, i.default)(o.default.mark((function e(n) {

                    var i, r, l, s;
                    return o.default.wrap((function(e) {

                        for (;;) switch (e.prev = e.next) {

                            case 0:
                            return e.next = 1, HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.DoorStone).generateAlignRectPattern(n, a);
                            case 1:
                            i = e.sent, r = t.transManager.createRequest(HSFPConstants.RequestType.ChangeDoorStone, [a, i]), t.transManager.commit(r), (l = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools))  &&  l.refresh(void 0, {

                                refreshStatusBar: !1
                            }), (s = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar))  &&  s.update();
                        case 2:
                        case "end":
                        return e.stop()
                    }
            }), e)
    })));
return function(t) {

    return e.apply(this, arguments)
}
}();
l(e)
}
},
panelShownHandler: function() {

    var t = e.getStatusBarControlById("wallPaperButton");
    t  &&  t.update({

        isActive: !0
    })
},
panelHiddenHandler: function() {

    var t = e.getStatusBarControlById("wallPaperButton");
    t  &&  t.update({

        isActive: !1
    })
}
},
d = a.getBottomFaceMaterial();
return d  &&  (l.seekId = d.seekId),
[l,
    c]
}
}
}
