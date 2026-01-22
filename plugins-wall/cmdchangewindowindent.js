/**
 * Module: CmdChangeWindowIndent
 * Original ID: 977042
 * Exports: CmdChangeWindowIndent
 */

(e, t, n) => {

    "use strict";
    var i = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdChangeWindowIndent = void 0;
var a = i(n(684190)),
o = i(n(999944)),
r = i(n(126007)),
l = i(n(474653)),
s = i(n(690294));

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
t.CmdChangeWindowIndent = function(e) {

    function t(e, n) {

        var i;
        return (0, a.default)(this, t),
        (i = c(this, t))._windows = e,
        i._indent = n,
        i
    }
return (0, s.default)(t, e),
(0, o.default)(t, [{

        key: "_setIndent",
        value: function(e) {

            var t = this.context.transManager.createRequest(HSFPConstants.RequestType.ChangeWindowIndent, [this._windows, e]);
            this.context.transManager.commit(t, !0)
        }
}, {

key: "onExecute",
value: function() {

    this._session = this.context.transManager.startSession({

        undoRedo: !1
    })
}
}, {

key: "onReceive",
value: function(e, t) {

    switch (e) {

        case "sliderdragmove":
        this._setIndent(t.value);
        break;
        case "sliderdragend":
        this._session.commit(), this._windows.forEach((function(e) {

            return e.buildPartsInfo()
        })), this.mgr.complete(this)
}
}
}])
}(HSApp.Cmd.Command)
}
