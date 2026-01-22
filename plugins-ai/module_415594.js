/**
 * Module: module_415594
 * Original ID: 415594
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

    function t(e, n, a, i) {

        var r;
        return (0, o.default)(this, t),
        (r = c(this, t))._toBeReplaced = e,
        r._contentInfo = n,
        r._position = a,
        r._rotation = i,
        r._removedSoftCloth = [],
        r
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            var e = this.context.transManager.createRequest(HSFPConstants.RequestType.ReplaceProduct, [this._toBeReplaced, this._contentInfo, {

                    position: this._position,
                    rotation: this._rotation,
                    isSmartReplace: !0
                }]);
        this.context.transManager.commit(e), this.mgr.complete(this), this.newEntity = e.newEntity, this._removedSoftCloth = e.getRemovedSoftCloth()
    }
}, {

key: "getRemovedSoftCloth",
value: function() {

    return this._removedSoftCloth
}
}, {

key: "canUndoRedo",
value: function() {

    return !1
}
}, {

key: "getDescription",
value: function() {

    return "替换物品"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
