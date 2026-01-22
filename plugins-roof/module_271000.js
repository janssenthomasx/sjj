/**
 * Module: module_271000
 * Original ID: 271000
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944));
n(911741);
var i = a(n(5340));
t.default = function() {

    return (0, o.default)((function e(t, n, a, o) {

        (0, r.default)(this, e), this.name = t, this.signalItemAdded = new HSCore.Util.Signal(this), this.signalItemRemoved = new HSCore.Util.Signal(this);
        var s = this._root = new i.default({

            name: t,
            itemGetter: a,
            itemAddedCallback: this._onItemAdded.bind(this),
            itemRemovedCallback: this._onItemRemoved.bind(this)
        }, n);
    o  &&  o.forEach((function(e) {

        return s.add(e)
    }))
}), [{

    key: "show",
    value: function() {

        this._root.show()
    }
}, {

key: "hide",
value: function() {

    this._root.hide()
}
}, {

key: "getRoot",
value: function() {

    return this._root
}
}, {

key: "getItem",
value: function(e) {

    var t = this._root;
    return e ? (e.split("/").forEach((function(e) {

        e  &&  t  &&  (t = t.getChild(e))
    })), t) : t
}
}, {

key: "addItem",
value: function(e, t) {

    var n = this.getItem(t);
    if (n) return n.add(e)
}
}, {

key: "removeItem",
value: function(e) {

    if (e) {

        var t = e.split("/"),
        n = t.pop(),
        a = t.join("/"),
        r = this.getItem(a);
        r  &&  r.remove(n)
    }
}
}, {

key: "_onItemAdded",
value: function(e, t) {

    this.signalItemAdded.dispatch({

        addedItem: e,
        folder: t
    })
}
}, {

key: "_onItemRemoved",
value: function(e, t) {

    this.signalItemRemoved.dispatch({

        removedItem: e,
        folder: t
    })
}
}])
}()
}
