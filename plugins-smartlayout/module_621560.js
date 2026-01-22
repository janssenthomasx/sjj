/**
 * Module: module_621560
 * Original ID: 621560
 */

(e, t, n) => {

    "use strict";
    var o = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
var a = o(n(684190)),
i = o(n(999944)),
r = o(n(671923)),
l = o(n(870812)),
s = o(n(975098)),
c = o(n(795876)),
u = o(n(445895)),
d = o(n(392213));

function p(e) {

    return e.addItems.forEach((function(e) {

        var t = e[0];
        ["label", "tooltip"].forEach((function(e) {

            var n = t[e];
            n  &&  (t[e] = ResourceManager.getString(n))
        }))
})),
e
}
t.default = function() {

    return (0, i.default)((function e() {

        (0, a.default)(this, e)
    }), [{

        key: "init_",
        value: function(e, t, n) {

            this._app = e, this._itemGetter = n, t(d.default.PLANE_TOOLBAR_ID, d.default.DEFAULT_TOOLBAR_ID, p(r.default)), t(d.default.RCP_TOOLBAR_ID, d.default.DEFAULT_TOOLBAR_ID, p(l.default)), t(d.default.FIRST_PERSON_3D_TOOLBAR_ID, d.default.DEFAULT_TOOLBAR_ID, p(s.default)), t(d.default.ORBIT_VIEW_3D_TOOLBAR_ID, d.default.DEFAULT_TOOLBAR_ID, p(c.default)), t(d.default.ORTH_VIEW_3D_TOOLBAR_ID, d.default.DEFAULT_TOOLBAR_ID, p(u.default))
        }
}])
}()
}
