/**
 * Module: module_187
 * Original ID: 187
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
a = n(735),
s = function(t) {

    function e() {

        return null  ! ==   t  &&  t.apply(this, arguments)  ||  this
    }
return r(e, t),
e.prototype.getLogParams = function() {

    var t,
    n;
    return window ? (e.graphicsCard = e.graphicsCard  ||  (0, a.getGraphicsCard)(), {

        platform: window.navigator  &&  window.navigator.platform,
        browserVersion: window.navigator  &&  navigator.appVersion,
        resolution: "".concat(window.screen.width, "*").concat(window.screen.height),
        devicePixelRatio: window.devicePixelRatio,
        graphicsCard: null   == =  (t = null  ==  e ? void 0 : e.graphicsCard)  ||  void 0   == =  t ? void 0 : t.graphicsCard,
        webglVersion: null   == =  (n = null  ==  e ? void 0 : e.graphicsCard)  ||  void 0   == =  n ? void 0 : n.webglVersion,
        memory: (0, a.getMemory)()
    }) : {
}
},
e.collecterName = "platformInfo",
e.graphicsCard = (0, a.getGraphicsCard)(),
e
}(i.default);
e.default = s
}
