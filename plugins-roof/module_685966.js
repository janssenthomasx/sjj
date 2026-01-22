/**
 * Module: module_685966
 * Original ID: 685966
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var r = a(n(684190)),
o = a(n(999944)),
i = a(n(312132)),
s = a(n(338968)),
l = a(n(681226));
t.default = function() {

    return (0, o.default)((function e(t) {

        (0, r.default)(this, e), s.default.setParams(t)
    }), [{

        key: "getDefaultHelpbarItems",
        value: function() {

            var e = (0, i.default)();
            return e[0].submenu  &&  e[0].submenu instanceof Array  &&  (e[0].submenu = e[0].submenu.filter((function(e) {

                return !e.disable
            }))), e = this._preProcess(e)
    }
}, {

key: "_preProcess",
value: function(e) {

    var t = this;
    return e.forEach((function(e) {

        var n;
        e.label  &&  (e.label = (n = e.label, ResourceManager.getString(n)));
        var a = s.default["".concat(e.name, "_Click")];
        a  &&  !e.onclick  &&  (e.onclick = a.bind(s.default)), e.submenu ? (e.type  ||  (e.type = l.default.folder), t._preProcess(e.submenu)) : e.type  ||  (e.type = l.default.button)
    })), e
}
}])
}()
}
