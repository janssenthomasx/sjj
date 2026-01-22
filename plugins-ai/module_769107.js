/**
 * Module: module_769107
 * Original ID: 769107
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
r = a(n(801644)),
l = a(n(549342));
t.default = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e)
    }), null, [{

        key: "createStyler",
        value: function(e, t) {

            if (e) {

                var n;
                switch (t = t  ||  {
                }, e.Class) {

                case HSConstants.ModelClass.NgDoor:
                case HSConstants.ModelClass.NgWindow:
                case HSConstants.ModelClass.NgHole:
                n = t.entire ? new l.default(e) : new r.default(e)
            }
        return n
    }
}
}, {

key: "getStylerEnv",
value: function(e) {

    if (e) {

        var t;
        switch (e.Class) {

            case HSConstants.ModelClass.NgDoor:
            case HSConstants.ModelClass.NgWindow:
            case HSConstants.ModelClass.NgHole:
            t = HSFPConstants.Environment.OpeningStyler
        }
    return t
}
}
}])
}()
}
