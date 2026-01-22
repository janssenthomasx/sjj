/**
 * Module: ChangePocketGeometryRequest
 * Original ID: 998004
 * Exports: ChangePocketGeometryRequest
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = t.ChangePocketGeometryRequest = void 0;
var r = a(n(416996)),
o = a(n(684190)),
i = a(n(999944)),
s = a(n(126007)),
l = a(n(474653)),
u = a(n(690294)),
c = n(114357);

function d(e, t, n) {

    return t = (0, l.default)(t),
    (0, s.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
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
t.ChangePocketGeometryRequest = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = d(this, t))._opening = e,
        a._metaData = n,
        a
    }
return (0, u.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = HSCore.Model.Pocket.create(this._metaData);
            this._changeGeometry(e)
        }
}, {

key: "onUndo",
value: function() {

    this._changeGeometry(this._savedPocket)
}
}, {

key: "onRedo",
value: function() {

    this._changeGeometry(this._savedPocket)
}
}, {

key: "_changeGeometry",
value: function(e) {

    var t = this._opening,
    n = (this._savedPocket = t.getPocket()).getMaterial().clone();
    n  &&  e.setMaterial(n), this._opening.addPocket(e)
}
}])
}(HSCore.Transaction.Request),
t.default = function(e, t) {

    return function(e) {

        var n = (0, r.default)(e, 1)[0],
        a = n.getPocket(),
        o = {

            types: HSCatalog.CategoryTypeEnum.ext_opening_pocket,
            customerCategories: [],
            guessYourFav: (0, c.getGuessYourFavoriteProducts)(n.getPocket()).profiles
        },
    i = {

        panelShownHandler: function() {

            var e = t.getStatusBarControlById("pocketGeometryButton");
            e  &&  e.update({

                isActive: !0
            })
    },
productSelectedHandler: function(e, t) {

    var a = n.seekId;
    if (!a  ||  e.id  ! ==   a) {

        var r = t.transManager.createRequest(HSFPConstants.RequestType.ChangePocketGeometry, [n, e]);
        t.transManager.commit(r);
        var o = HSApp.App.getApp(),
        i = o  &&  o.pluginManager.getPlugin(HSFPConstants.PluginType.ContextualTools);
        i  &&  i.refresh(void 0, {

            refreshStatusBar: !1
        });
    var s = HSApp.App.getApp().pluginManager.getPlugin(HSFPConstants.PluginType.PropertyBar);
    s  &&  s.update()
}
},
panelHiddenHandler: function() {

    var e = t.getStatusBarControlById("pocketGeometryButton");
    e  &&  e.update({

        isActive: !1
    })
}
};
return a  &&  (o.seekId = a.seekId),
[o,
    i]
}
}
}
