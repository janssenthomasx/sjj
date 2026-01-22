/**
 * Module: module_649670
 * Original ID: 649670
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
c = a(n(690294)),
u = n(635589);

function p(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, d() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function d() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (d = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e, n) {

        var a;
        return (0, o.default)(this, t),
        (a = p(this, t))._members = e,
        a._meta = n,
        a
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e, n, a, o, i, r, c, p, d, g, f = HSCore.Doc.getDocManager().activeDocument.scene.activeLayer,
            m = HSCore.Model.Group.create(this._meta),
            h = HSApp.App.getApp().environmentManager.getEnvironment().id;
            if ("tpzz"   == =  h  ||  "tpzz-cabinet"   == =  h) {

                var y = (e = this._members, a = [HSConstants.ModelClass.DAssembly, HSConstants.ModelClass.DExtruding, HSConstants.ModelClass.DContent, HSConstants.ModelClass.NgGroup], o = [u.HSCatalog.ContentTypeEnum.Accessory, u.HSCatalog.ContentTypeEnum.AccessoryCeilingAttached, u.HSCatalog.ContentTypeEnum.AccessoryClothes, u.HSCatalog.ContentTypeEnum.AccessoryFloorBased, u.HSCatalog.ContentTypeEnum.AccessoryOnTopOfOthers, u.HSCatalog.ContentTypeEnum.AccessoryWallAttached], i = 0, e.forEach((function(e) {

                    if (!HSCore.Util.Content.isGenerateModel(e)  &&  !e.contentType.isTypeOf(o)  &&  a.includes(e.Class)) {

                        var t = e.outline,
                        r = GeLib.PolygonUtils.getArea(t);
                        i < r  &&  (i = r, n = e)
                    }
            })), n  ||  (n = e.filter((function(e) {

            return !e.contentType.isTypeOf(o)
        })).sort((function(e, t) {

        return GeLib.PolygonUtils.getArea(t.outline) - GeLib.PolygonUtils.getArea(e.outline)
    }))[0]), n);
y = y  ||  this._members[0], m.rotation = y.rotation
}
return this._spec = {

    group: m,
    members: this._members,
    parent: f
}, HSCore.Util.Content.addGroup(this._spec), (r = t, c = "onCommit", p = this, d = 3, g = (0, s.default)((0, l.default)(1 & d ? r.prototype : r), c, p), 2 & d  &&  "function"  ==  typeof g ? function(e) {

return g.apply(p, e)
} : g)([]), m
}
}, {

key: "onUndo",
value: function() {

    HSCore.Util.Content.removeGroup(this._spec.group)
}
}, {

key: "onRedo",
value: function() {

    HSCore.Util.Content.addGroup(this._spec)
}
}, {

key: "getDescription",
value: function() {

    return "模型组合"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSCore.Transaction.Request)
}
