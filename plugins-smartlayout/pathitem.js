/**
 * Module: PathItem
 * Original ID: 209922
 * Exports: PathItem
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.PathItem = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = n(185445);
t.PathItem = function() {

    return (0, i.default)((function e(t) {

        (0, a.default)(this, e), this._isShow = void 0, this.node = void 0, this.node = t.path(), this._isShow = !0
    }), [{

        key: "path",
        set: function(e) {

            this.attr({

                d: (0, r.toSvgPath)(e)
            })
    }
}, {

key: "attr",
value: function(e) {

    return this.node.attr(e), this
}
}, {

key: "marker",
value: function(e) {

    this.node.marker("start", e), this.node.marker("end", e)
}
}, {

key: "show",
value: function() {

    this._isShow  ||  (this._isShow = !0, this.node.show())
}
}, {

key: "hide",
value: function() {

    this._isShow  &&  (this._isShow = !1, this.node.hide())
}
}, {

key: "dispose",
value: function() {

    this.node.remove()
}
}])
}()
}
