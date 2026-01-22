/**
 * Module: module_573909
 * Original ID: 573909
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

function g(e, t, n, a) {

    var o = (0, s.default)((0, l.default)(1 & a ? e.prototype : e), t, n);
    return 2 & a  &&  "function"  ==  typeof o ? function(e) {

        return o.apply(n, e)
    } : o
}
t.default = function(e) {

    function t(e) {

        var n;
        return (0, o.default)(this, t),
        (n = p(this, t)).customDuplicateDate = void 0,
        n.transaction = void 0,
        n.customDuplicateDate = e,
        n
    }
return (0, c.default)(t, e),
(0, i.default)(t, [{

        key: "onCommit",
        value: function() {

            var e = this.createContent();
            return g(t, "onCommit", this, 3)([]), e
        }
}, {

key: "createContent",
value: function() {

    var e = u.HSCore.Model.EntityProxyFactory.getProxyObject(this.customDuplicateDate.proxyId);
    if (e) {

        var t;
        this.transaction = e.prepareUndoData();
        var n = e.loadFromDuplicateData(this.customDuplicateDate);
        if (n) {

            var a = {

                content: n,
                host: void 0,
                parent: u.HSCore.Doc.getDocManager().activeDocument.scene.activeLayer
            };
        u.HSCore.Util.Content.addContent(a)
    }
return null   == =  (t = this.transaction)  ||  void 0   == =  t  ||  t.prepareRedo(), n
}
return null
}
}, {

key: "onUndo",
value: function() {

    this.transaction  &&  this.transaction.undo(), g(t, "onUndo", this, 3)([])
}
}, {

key: "onRedo",
value: function() {

    g(t, "onRedo", this, 3)([]), this.transaction  &&  this.transaction.redo()
}
}])
}(u.HSCore.Transaction.Common.StateRequest)
}
