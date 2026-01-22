/**
 * Module: UI
 * Original ID: 220717
 * Exports: UI
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.UI = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = n(616799),
s = a(n(392852)),
l = a(n(276033)),
u = a(n(304883));
t.UI = function() {

    return (0, o.default)((function e(t) {

        (0, r.default)(this, e), this.handler = void 0, this.propertyBarElement = void 0, this._isShow = void 0, this.propertyBarNode = void 0, this.handler = t, this._isShow = !1
    }), [{

        key: "init",
        value: function() {

            var e = document.querySelector("#plugin-container"),
            t = document.createElement("div");
            t.className = "propertybar-container", this.propertyBarElement = t, e.appendChild(t);
            var n = document.createElement("div");
            n.id = "msg-wrapper", e.appendChild(n)
        }
}, {

key: "show",
value: function(e) {

    var t = this,
    n = arguments.length > 1  &&  void 0  ! ==   arguments[1]  &&  arguments[1];
    if (this.propertyBarElement) {

        this._isShow  ||  ($(".propertybar-container").show(), this._isShow = !0);
        var a = this.propertyBarElement,
        r = (0, i.initPropertyBarDataModel)(e);
        l.default.render(u.default.createElement(s.default, {

            ref: function(e) {

                t.propertyBarNode = e
            },
        isReadonly: n,
        item: r
    }), a, (function() {

    t.handler.signalPopulatePropertyBarTeminated.dispatch()
}))
}
}
}, {

key: "foldPropertybar",
value: function() {

    this.propertyBarNode.rightViewModal.toggleModalShow(!0), this.propertyBarNode.rightViewModal.showToggleModalBtn(!0)
}
}, {

key: "hide",
value: function() {

    this.propertyBarElement  &&  this._isShow  &&  (this._isShow = !1, $(".propertybar-container").hide())
}
}])
}()
}
