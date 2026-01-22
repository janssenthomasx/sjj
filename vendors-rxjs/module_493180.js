/**
 * Module: module_493180
 * Original ID: 493180
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    });
var n = function() {

    var e = this;
    this.saveImgFiles = function(t, n, r) {

        void 0   == =  r  &&  (r = !1),
        e.store[t]  &&  !r  ||  (e.store[t] = n)
    },
this.getImgFile = function(t, n) {

    return e.store[t]  ||  n
},
this.getAllImgFiles = function() {

    return e.store
},
this.resetImgFiles = function() {

    return e.store = {
    }
},
this.store = {
}
};
t.default = n
}
