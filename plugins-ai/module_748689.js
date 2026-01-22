/**
 * Module: module_748689
 * Original ID: 748689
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
s = a(n(690294));

function c(e, t, n) {

    return t = (0, l.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, l.default)(e).constructor) : t.apply(e, n))
}

function u() {

    try {

        var e = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {
        })))
} catch (e) {
}
return (u = function() {

    return !!e
})()
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = c(this, t))._content = e,
        n.MaterialBrushUtil = HSApp.PaintPluginHelper.Util.MaterialBrushUtil,
        n._content instanceof HSCore.Model.CustomizedModel  &&  (n._diyBefores = n.MaterialBrushUtil  &&  n.MaterialBrushUtil.getDiyFaceMaterialDump(n._content)),
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            this._content.flip = 1 ^ this._content.flip, this._content instanceof HSCore.Model.CustomizedModel  &&  (this._content.refreshFaceMaterial(), this._diyAfters = this.MaterialBrushUtil  &&  this.MaterialBrushUtil.getDiyFaceMaterialDump(this._content))
        }
}, {

key: "onUndo",
value: function() {

    this._content.flip = 1 ^ this._content.flip, this._diyBefores  &&  this.MaterialBrushUtil  &&  this.MaterialBrushUtil.setDiyFaceMaterialDump(this._content, this._diyBefores)
}
}, {

key: "onRedo",
value: function() {

    this._content.flip = 1 ^ this._content.flip, this._diyAfters  &&  this.MaterialBrushUtil  &&  this.MaterialBrushUtil.setDiyFaceMaterialDump(this._content, this._diyAfters)
}
}, {

key: "getDescription",
value: function() {

    return "翻转物品"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSCore.Transaction.Request)
}
