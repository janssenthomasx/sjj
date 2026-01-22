/**
 * Module: module_929744
 * Original ID: 929744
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

function d(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = u(this, t))._customizedModel = e,
        n._childrenHeight = new Map,
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            return this._spec = HSCore.Util.Content.removeCustomizedModel(this._customizedModel), this._getLightingsOffsetHeight(), d(t, "onCommit", this, 3)([]), this._moveAttachedContents("onRedo"), this._customizedModel
        }
}, {

key: "_getLightingsOffsetHeight",
value: function() {

    var e = this;
    this._customizedModel.forEachContent((function(t) {

        t.contentType  &&  !t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_tubeLamp)  &&  t.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingAttachedLighting)  &&  e._childrenHeight.set(t.ID, t.z)
    }))
}
}, {

key: "_moveAttachedContents",
value: function(e) {

    var t = this,
    n = HSCore.Doc.getDocManager().activeDocument,
    a = n.scene.activeLayer ? n.scene.activeLayer.height : n.global_wall_height3d;
    this._customizedModel.forEachContent((function(n) {

        n.contentType  &&  !n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_tubeLamp)  &&  n.contentType.isTypeOf(HSCatalog.ContentTypeEnum.ext_CeilingAttachedLighting)  &&  (n.z = "onRedo"   == =  e ? a - n.ZSize : t._childrenHeight.get(n.ID), n.dirtyPosition())
    }))
}
}, {

key: "onUndo",
value: function() {

    d(t, "onUndo", this, 3)([]), HSCore.Util.Content.addCustomizedModel(this._spec), this._moveAttachedContents("onUndo")
}
}, {

key: "onRedo",
value: function() {

    HSCore.Util.Content.removeCustomizedModel(this._customizedModel), d(t, "onRedo", this, 3)([]), this._moveAttachedContents("onRedo")
}
}, {

key: "getDescription",
value: function() {

    return "删除硬装造型"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSCore.Transaction.Common.CompositeRequest)
}
