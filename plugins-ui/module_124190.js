/**
 * Module: module_124190
 * Original ID: 124190
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var o = i(n(684190)),
a = i(n(999944)),
r = i(n(126007)),
s = i(n(474653)),
l = i(n(690294));

function c(e, t, n) {

    return t = (0, s.default)(t),
    (0, r.default)(e, u() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
        (n = c(this, t))._group = e,
        n._members = n._group.members.slice(),
        n
    }
return (0, l.default)(t, e),
(0, a.default)(t, [{

        key: "onExecute",
        value: function() {

            this.context.app.selectionManager.unselect(this._group);
            var e = this.context.transManager,
            t = e.createRequest(HSFPConstants.RequestType.UngroupContents, [this._group]);
            e.commit(t), this.mgr.complete(this)
        }
}, {

key: "onUndo",
value: function() {

    var e = this.context.app.selectionManager,
    t = !1;
    this._members.forEach((function(n) {

        e.hasSelected(n)  &&  (t = !0, e.unselect(n))
    })), this._request.onUndo(), t  &&  e.select(this._group)
}
}, {

key: "onRedo",
value: function() {

    this.context.app.selectionManager.unselect(this._group), this._request.onRedo()
}
}, {

key: "getDescription",
value: function() {

    return "解除模型组合"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
