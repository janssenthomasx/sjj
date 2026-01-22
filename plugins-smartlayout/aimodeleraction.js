/**
 * Module: AIModelerAction
 * Original ID: 955821
 * Exports: AIModelerAction
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.AIModelerAction = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(713688)),
c = o(n(690294)),
u = n(536544),
d = n(635589),
p = n(518193);

function g(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, m() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function m() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (m = function() {

    return !!e
})()
}

function h(e, t, n, o) {

    var a = (0, s.default)((0, l.default)(1 & o ? e.prototype : e), t, n);
    return 2 & o  &&  "function"  ==  typeof a ? function(e) {

        return a.apply(n, e)
    } : a
}
t.AIModelerAction = function(e) {

    function t() {

        var e;
        return (0, a.default)(this, t),
        (e = g(this, t))._signalHook = void 0,
        e._signalHook = new d.HSCore.Util.SignalHook(e),
        e
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function(e) {

            var n = this;
            h(t, "onExecute", this, 3)([]);
            var o = p.HSApp.Catalog.DataConfig.CustomAttributeIdEnum,
            a = o.aiModeler,
            i = o.aiMoodboard,
            r = o.aiMaterial,
            l = o.aiResult,
            s = {

                aiModelerUpload: a,
                aiMoodboardUpload: i,
                aiMaterial: r
            }[e.actionType],
        c = p.HSApp.Catalog.CatalogSignalManager.getInstance();
        this._signalHook.listen(c.signalCatalogRenderEnd, (function() {

            adskUser.isEnterprise  ||  p.HSApp.Catalog.Manager.showPageByCategoryId({

                custAttr: l,
                menuId: p.HSApp.Catalog.DataConfig.MenuIdEnum.myModelLibrary,
                subPageId: s
            }), n.onDestroy()
    }))
}
}, {

key: "onDestroy",
value: function() {

    h(t, "onDestroy", this, 3)([]), this._removeWindowUrlParams(), this._signalHook.dispose()
}
}, {

key: "_removeWindowUrlParams",
value: function() {

    var e = p.HSApp.Util.Url.replaceParamsInUrl({

        actionType: ""
    });
p.HSApp.Util.Url.addWindowHistoryState("actionType", "", e)
}
}])
}(u.Action)
}
