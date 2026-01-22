/**
 * Module: module_705499
 * Original ID: 705499
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(416996)),
i = o(n(684190)),
r = o(n(999944)),
l = o(n(126007)),
s = o(n(474653)),
c = o(n(690294)),
u = o(n(336664));

function d(e, t, n) {

    return t = (0, s.default)(t),
    (0, l.default)(e, p() ? Reflect.construct(t, n  ||  [], (0, s.default)(e).constructor) : t.apply(e, n))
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
t.default = function(e) {

    function t(e, n, o, r, l) {

        var s;
        (0, i.default)(this, t);
        var c = l.addItems,
        u = l.excludeItems,
        p = l.includeItems,
        g = l.isInDefaultEnv;
        return (s = d(this, t, [e, o, r, void 0, g]))._base = n,
        s.pathDictionary = n.pathDictionary,
        s._excludeItems = u,
        s._includeItems = p,
        n.getRoot().childItems.forEach((function(e) {

            return s._checkAndAddLinkedItem(e)
        })),
    (c  ||  []).forEach((function(e) {

        var t = (0, a.default)(e, 2),
        n = t[0],
        o = t[1];
        s.addItem(n, o)
    })),
(s._signalHook = new HSCore.Util.SignalHook(s)).listen(n.signalItemAdded, s._onBaseItemAdded).listen(n.signalItemRemoved, s._onBaseItemRemoved),
s
}
return (0, c.default)(t, e),
(0, r.default)(t, [{

        key: "_onBaseItemAdded",
        value: function(e) {

            var t = e.data.addedItem;
            this.pathDictionary = this._base.pathDictionary, this._checkAndAddLinkedItem(t)
        }
}, {

key: "_onBaseItemRemoved",
value: function(e) {

    var t = e.data,
    n = t.removedItem,
    o = t.folder.getPath();
    this.pathDictionary = this._base.pathDictionary;
    var a = o ? "".concat(o, "/").concat(n.name) : n.name;
    this._isBaseItemExcluded(a)  ||  this.removeItem(a)
}
}, {

key: "_isBaseItemExcluded",
value: function(e) {

    return !(!this._includeItems  ||  this._includeItems.includes(e))  ||  !(!this._excludeItems  ||  !this._excludeItems.includes(e))
}
}, {

key: "_checkAndAddLinkedItem",
value: function(e) {

    var t = this,
    n = e.getPath();
    this._isBaseItemExcluded(n)  ||  (this.addItem({

        order: e.data.order,
        toolbar: this._base.name,
        path: n
    }, e.parent.getPath()), e.childItems  &&  e.childItems.forEach((function(e) {

    return t._checkAndAddLinkedItem(e)
})))
}
}])
}(u.default)
}
