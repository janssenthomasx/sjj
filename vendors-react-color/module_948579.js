/**
 * Module: module_948579
 * Original ID: 948579
 */

(e, t, n) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    });
var r = {

    batch: !0
};
Object.defineProperty(t, "batch", {

    enumerable: !0,
    get: function() {

        return o.unstable_batchedUpdates
    }
});
var a = n(134956);
Object.keys(a).forEach((function(e) {

    "default"  ! ==   e  &&  "__esModule"  ! ==   e  &&  (Object.prototype.hasOwnProperty.call(r, e)  ||  e in t  &&  t[e]   == =  a[e]  ||  Object.defineProperty(t, e, {

        enumerable: !0,
        get: function() {

            return a[e]
        }
}))
}));
var o = n(554451);
(0, n(1349).setBatch)(o.unstable_batchedUpdates)
}
