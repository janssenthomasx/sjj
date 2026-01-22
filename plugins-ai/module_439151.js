/**
 * Module: module_439151
 * Original ID: 439151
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
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            this.context.app.selectionManager.unselect(this._content), this._request = this.context.transManager.createRequest(HSFPConstants.RequestType.DeleteProduct, [this._content]), this._request.commit(), this.mgr  &&  this.mgr.complete(this)
        }
}, {

key: "onUndo",
value: function() {

    this._request.onUndo()
}
}, {

key: "onRedo",
value: function() {

    this._request.onRedo()
}
}, {

key: "getDescription",
value: function() {

    return "删除物品"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
