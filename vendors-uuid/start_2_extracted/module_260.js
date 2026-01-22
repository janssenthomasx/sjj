/**
 * Module: module_260
 * Original ID: 260
 */

function(t, e, n) {

    "use strict";
    var o,
    r = this  &&  this.__extends  ||  (o = function(t, e) {

        return o = Object.setPrototypeOf  ||  {

            __proto__: []
        }
    instanceof Array  &&  function(t, e) {

        t.__proto__ = e
    }  ||  function(t, e) {

    for (var n in e) Object.prototype.hasOwnProperty.call(e, n)  &&  (t[n] = e[n])
}, o(t, e)
}, function(t, e) {

if ("function"  !=  typeof e  &&  null  ! ==   e) throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");

function n() {

    this.constructor = t
}
o(t, e), t.prototype = null   == =  e ? Object.create(e) : (n.prototype = e.prototype, new n)
});
Object.defineProperty(e, "__esModule", {

    value: !0
});
var i = n(431),
a = n(100),
s = function(t) {

    function e() {

        return null  ! ==   t  &&  t.apply(this, arguments)  ||  this
    }
return r(e, t),
e.prototype.getLogParams = function() {

    var t;
    return {

        pageId: a.pageId,
        page: (null   == =  (t = null   == =  window  ||  void 0   == =  window ? void 0 : window.location)  ||  void 0   == =  t ? void 0 : t.href)  ||  "",
        logName: this.logName,
        prePageId: a.config.prePageId,
        tabId: a.config.tabId
    }
},
e.collecterName = "pageId",
e.dataExtend = !0,
e
}(i.default);
e.default = s
}
