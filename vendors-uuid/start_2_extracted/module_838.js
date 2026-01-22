/**
 * Module: module_838
 * Original ID: 838
 */

function(t, e, n) {

    "use strict";
    var o = this  &&  this.__createBinding  ||  (Object.create ? function(t, e, n, o) {

        void 0   == =  o  &&  (o = n);
        var r = Object.getOwnPropertyDescriptor(e, n);
        r  &&  !("get" in r ? !e.__esModule : r.writable  ||  r.configurable)  ||  (r = {

            enumerable: !0,
            get: function() {

                return e[n]
            }
    }), Object.defineProperty(t, o, r)
} : function(t, e, n, o) {

void 0   == =  o  &&  (o = n), t[o] = e[n]
}),
r = this  &&  this.__exportStar  ||  function(t, e) {

    for (var n in t) "default"   == =  n  ||  Object.prototype.hasOwnProperty.call(e, n)  ||  o(e, t, n)
};
Object.defineProperty(e, "__esModule", {

    value: !0
}),
e.loggerManager = e.performanceDateNow = e.collecterDecortator = void 0,
r(n(889), e),
r(n(431), e);
var i = n(224);
Object.defineProperty(e, "collecterDecortator", {

    enumerable: !0,
    get: function() {

        return i.collecterDecortator
    }
});
var a = n(336);
Object.defineProperty(e, "performanceDateNow", {

    enumerable: !0,
    get: function() {

        return a.performanceDateNow
    }
});
var s = n(285);
Object.defineProperty(e, "loggerManager", {

    enumerable: !0,
    get: function() {

        return s.loggerManager
    }
}),
r(n(914), e)
}
