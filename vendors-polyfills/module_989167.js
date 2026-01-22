/**
 * Module: module_989167
 * Original ID: 989167
 */

(e, n, t) => {

    "use strict";
    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.default = void 0;
var r = t(948579);
n.default = function(e) {

    var n = e.context,
    t = (0, r.createSelectorHook)(n),
    a = (0, r.createDispatchHook)(n);
    return {

        onStoreCreated: function() {

            return {

                useSelector: t,
                useDispatch: a
            }
    }
}
}
}
