/**
 * Module: module_906072
 * Original ID: 906072
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(126007)),
s = a(n(474653)),
l = a(n(713688)),
u = a(n(690294)),
c = n(635589),
d = n(518193),
p = n(969029);

function f(e, t, n) {

    return t = (0, s.default)(t),
    (0, i.default)(e, g() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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

function h(e, t, n, a) {

    var r = (0, l.default)((0, s.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof r ? function(e) {

        return r.apply(n, e)
    } : r
}
t.default = function(e) {

    function t(e) {

        var n;
        (0, r.default)(this, t),
        (n = f(this, t))._content = void 0,
        n._isSuccessed = !1,
        n._content = e;
        var a = c.HSCore.Util.Layer.getEntityLayer(n._content);
        return c.HSCore.Util.FaceMoldingFitHelper.getInstance().startListening(a),
        n
    }
return (0, u.default)(t, e),
(0, o.default)(t, [{

        key: "doReceive",
        value: function(e, t) {

            var n = t.node,
            a = t.newValue,
            r = d.HSApp.App.getApp().designMetadata.get("sizeLimitUnlock");
            switch (e) {

                case "changing":
                case "dragMove":
                case "changeend":
                case "dragEnd":
                case "onBoolInputDataChange":
                n  &&  n.onEnter  &&  (n.type  ! ==   p.EN_PROPERTY_PANEL_ITEM_TYPE.FLOAT  &&  n.type  ! ==   p.EN_PROPERTY_PANEL_ITEM_TYPE.INTEGER  ||  !r  &&  Array.isArray(n.minMax)  &&  (a < n.minMax[0] ? a = n.minMax[0] : n.minMax[1]  &&  a > n.minMax[1]  &&  (a = n.minMax[1])), n.onEnter(n, a), "MATERIIAL"   == =  n.type  &&  this._content.buildMaterial(), this._isSuccessed = !0);
                break;
                case "Reset":
                n  &&  n.onRightTitleClick  &&  (n.onRightTitleClick(n), this._isSuccessed = !0)
            }
        var o = d.HSApp.App.getApp(),
        i = o.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools);
        i  &&  i.refresh(void 0, {

            refreshStatusBar: !1
        });
    var s = o.pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
    return s  &&  s.update(), this._isSuccessed
}
}, {

key: "onReceive",
value: function(e, t) {

    return this.doReceive(e, t)
}
}, {

key: "onCommit",
value: function() {

    if (this._content.build(), c.HSCore.Util.FaceMoldingFitHelper.getInstance().autoFit(), this._content.getHost() instanceof c.HSCore.Model.NCustomizedParametricRoof) {

        var e = this._content.getHost();
        e.dirtyClipGeometry(), e.dirtyFaceMaterials()
    }
return h(t, "onCommit", this, 3)([]), this._isSuccessed
}
}, {

key: "onUndo",
value: function() {

    if (h(t, "onUndo", this, 3)([]), this._content.getHost() instanceof c.HSCore.Model.NCustomizedParametricRoof) {

        var e = this._content.getHost();
        e.dirtyClipGeometry(), e.dirtyFaceMaterials()
    }
this._content.refreshMaterial()
}
}, {

key: "onRedo",
value: function() {

    if (h(t, "onRedo", this, 3)([]), this._content.getHost() instanceof c.HSCore.Model.NCustomizedParametricRoof) {

        var e = this._content.getHost();
        e.dirtyClipGeometry(), e.dirtyFaceMaterials()
    }
this._content.refreshMaterial()
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}, {

key: "getDescription",
value: function() {

    return "编辑参数化门窗"
}
}, {

key: "getCurrentParams",
value: function() {

    return {

        activeSection: "contentEdit",
        activeSectionName: "模型操作",
        clicksRatio: {

            id: this._content.seekId,
            name: this._content.displayName
        }
}
}
}])
}(c.HSCore.Transaction.Common.StateRequest)
}
