/**
 * Module: module_361598
 * Original ID: 361598
 */

(e, t) => {

    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.getSpinSize = function() {

    var e = arguments.length > 0  &&  void 0  ! ==   arguments[0] ? arguments[0] : 0,
    t = arguments.length > 1  &&  void 0  ! ==   arguments[1] ? arguments[1] : 0,
    r = e / t * e;
    isNaN(r)  &&  (r = 0);
    return r = Math.max(r, n),
    Math.floor(r)
};
var n = 20
}
