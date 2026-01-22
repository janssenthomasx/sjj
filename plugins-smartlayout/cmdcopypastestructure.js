/**
 * Module: CmdCopyPasteStructure
 * Original ID: 394069
 * Exports: CmdCopyPasteStructure
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.CmdCopyPasteStructure = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(126007)),
l = o(n(474653)),
s = o(n(690294));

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
t.CmdCopyPasteStructure = function(e) {

    function t(e) {

        var n;
        return (0, a.default)(this, t),
        (n = c(this, t)).structure = e.selectedContents[0],
        n
    }
return (0, s.default)(t, e),
(0, i.default)(t, [{

        key: "onExecute",
        value: function() {

            this.transManager = this.context.transManager, this._request = this.transManager.createRequest(HSFPConstants.RequestType.CopyPasteStructure, [this.structure]), this.mgr.complete(this)
        }
}, {

key: "onComplete",
value: function() {

    var e = this.transManager.commit(this._request);
    this.output = [e]
}
}, {

key: "getDescription",
value: function() {

    return "复制粘贴结构体"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSApp.Cmd.Command)
}
