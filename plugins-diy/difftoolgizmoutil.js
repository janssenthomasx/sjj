/**
 * Module: DiffToolGizmoUtil
 * Original ID: 325192
 * Exports: DiffToolGizmoUtil
 */

(e, t, n) => {

    "use strict";
    var a = n(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.DiffToolGizmoUtil = void 0;
var o = a(n(684190)),
i = a(n(999944)),
r = n(635589),
l = a(n(954015)),
s = a(n(101818));
t.DiffToolGizmoUtil = function() {

    return (0, i.default)((function e() {

        (0, o.default)(this, e)
    }), null, [{

        key: "getDiffToolHighLightGizmo",
        value: function(e, t, n, a) {

            var o = new l.default(e, t, n, a);
            return n.entity instanceof r.HSCore.Model.NCustomizedStructure  &&  (o = new s.default(e, t, n, a)), o
        }
}])
}()
}
