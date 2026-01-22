/**
 * Module: module_726209
 * Original ID: 726209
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
        (n = u(this, t))._content = e,
        n._contentHost = n._content  &&  n._content.getHost(),
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this._content,
            n = e.host;
            this.tryCreateEntityProxyUndoRedoObject(e);
            var a = e.getProxyObject();
            if (a ? a.removeFromFloorplan(e) : this._spec = HSCore.Util.Content.removeContent(e), n  &&  HSApp.Util.Content.isCustomModel(n)  &&  n instanceof HSCore.Model.Content)
            if (HSApp.Util.Content.isCustomModel(e)  &&  a) a.updateCounterTop(n);
            else {

                this.tryCreateEntityProxyUndoRedoObject(n);
                var o = n.getProxyObject();
                null  ==  o  ||  o.updateCounterTop(n)
            }
        return d(t, "onCommit", this, 3)([]), this._content
    }
}, {

key: "onUndo",
value: function() {

    d(t, "onUndo", this, 3)([]), this._content  &&  this._contentHost  &&  this._content.getHost()  ! ==   this._contentHost  &&  this._content.assignTo(this._contentHost)
}
}, {

key: "canTransactField",
value: function() {

    return !0
}
}, {

key: "getDescription",
value: function() {

    return "删除模型"
}
}, {

key: "getCategory",
value: function() {

    return HSFPConstants.LogGroupTypes.ContentOperation
}
}])
}(HSCore.Transaction.Common.StateRequest)
}
