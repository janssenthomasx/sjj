/**
 * Module: module_230123
 * Original ID: 230123
 */

(e, t, n) => {

    "use strict";
    var i = n(283673),
    a = i(n(796219)),
    r = i(n(751224)),
    o = i(n(684190)),
    s = i(n(999944)),
    l = i(n(126007)),
    u = i(n(474653)),
    c = i(n(690294)),
    d = i(n(401378)),
    p = n(516926);

    function f(e, t, n) {

        return t = (0, u.default)(t),
        (0, l.default)(e, h() ? Reflect.construct(t, n  ||  [], (0, u.default)(e).constructor) : t.apply(e, n))
    }

function h() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (h = function() {

    return !!e
})()
}
var g = function(e) {

    function t() {

        var e;
        return (0, o.default)(this, t),
        (e = f(this, t, [{

                name: "layer editing",
                description: "Process layer edit commands and its gizmos.",
                dependencies: [HSFPConstants.PluginType.Toolbar, HSFPConstants.PluginType.ContextualTools, HSFPConstants.PluginType.PropertyBar, HSFPConstants.PluginType.LeftMenu, HSFPConstants.PluginType.RightMenu, HSFPConstants.PluginType.PageHeader]
            }]))._handler = void 0,
    e
}
return (0, c.default)(t, e),
(0, s.default)(t, [{

        key: "onActive",
        value: function(e, t) {

            this._handler = new d.default, this._handler.init(e.app, t)
        }
}, {

key: "onDeactive",
value: function() {
}
}, {

key: "enterSlabEdit",
value: function(e) {

    this._handler.enterSlabEdit(e)
}
}, {

key: "exitSlabEdit",
value: function() {

    this._handler.exitSlabEdit()
}
}, {

key: "canShow",
value: function() {

    return this._handler._canShow()
}
}, {

key: "show",
value: function() {

    this._handler.show()
}
}, {

key: "hide",
value: function() {

    this._handler.hide()
}
}, {

key: "disableLayerEdit",
value: function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0]  &&  arguments[0];
    this._handler.disableLayerEdit(e)
}
}, {

key: "enableLayerEdit",
value: function() {

    this._handler.enableLayerEdit()
}
}, {

key: "setPosition",
value: function(e, t) {

    this._handler.setPosition(e, t)
}
}, {

key: "resetPosition",
value: function() {

    this._handler.resetPosition()
}
}, {

key: "setEditMode",
value: function(e) {

    this._handler.setEditMode(e)
}
}, {

key: "setLayerEditReadonlyMode",
value: function() {

    this._handler.setLayerEditReadonlyMode()
}
}, {

key: "setLayerEditEditMode",
value: function() {

    this._handler.setLayerEditEditMode()
}
}, {

key: "setDarkMode",
value: function(e) {

    this._handler.setDarkMode(e)
}
}, {

key: "setlayerEditBarParams",
value: function(e) {

    this._handler.setlayerEditBarParams(e)
}
}, {

key: "getLayersEditData",
value: function(e) {

    return this._handler.getLayersEditData(e)
}
}, {

key: "activateLayer",
value: function(e) {

    this._handler.activateLayer(e)
}
}, {

key: "exportFloorplanModificationData",
value: (n = (0, r.default)(a.default.mark((function e() {

    var t, n, i = arguments;
    return a.default.wrap((function(e) {

        for (;;) switch (e.prev = e.next) {

            case 0:
            return t = i.length > 0  &&  void 0  ! ==   i[0] ? i[0] : "defaultCategoryDependency", e.next = 1, NWTK.ajax.get("https://jr-prod-cms-assets.oss-cn-beijing.aliyuncs.com/Config/floorplanModDependency/".concat(t, ".json"), {

                dataType: "json"
            });
        case 1:
        return n = e.sent, e.abrupt("return", this._handler.exportFloorplanModificationData(n));
        case 2:
        case "end":
        return e.stop()
    }
}), e, this)
}))), function() {

return n.apply(this, arguments)
})
}, {

key: "createFloorDimensionGizmo",
value: function(e, t, n) {

    return new p.FloorDimension(e, t, n)
}
}]);
var n
}(HSApp.Plugin.IPlugin);
HSApp.Plugin.registerPlugin(HSFPConstants.PluginType.LayerEdit, g)
}
