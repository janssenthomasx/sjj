/**
 * Module: module_347123
 * Original ID: 347123
 */

(e, t, n) => {

    var r = n(283673).default;
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = function(e, t, n, r) {

    var o = a.default.unstable_batchedUpdates ? function(e) {

        a.default.unstable_batchedUpdates(n, e)
    } : n;
null  !=  e  &&  e.addEventListener  &&  e.addEventListener(t, o, r);
return {

    remove: function() {

        null  !=  e  &&  e.removeEventListener  &&  e.removeEventListener(t, o, r)
    }
}
};
var a = r(n(276033))
}
