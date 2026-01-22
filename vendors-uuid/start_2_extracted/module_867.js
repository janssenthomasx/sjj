/**
 * Module: module_867
 * Original ID: 867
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
a = n(489),
s = function(t) {

    function e() {

        return null  ! ==   t  &&  t.apply(this, arguments)  ||  this
    }
return r(e, t),
e.prototype.getLogParams = function() {

    var t,
    e,
    o = n.g.HSApp,
    r = null   == =  (t = null  ==  o ? void 0 : o.App)  ||  void 0   == =  t ? void 0 : t.getApp(),
    i = (0, a.getQueryStrings)(location.search),
    s = null  ==  i ? void 0 : i.env,
    l = null   == =  (e = null  ==  r ? void 0 : r.appParams)  ||  void 0   == =  e ? void 0 : e.biz,
    c = n.g.adskUser;
    return {

        umsId: (null  ==  c ? void 0 : c.uid)  ||  "",
        sessionId: (null  ==  c ? void 0 : c.sid)  ||  "",
        employeeId: null  ==  c ? void 0 : c.employeeId,
        site: (null  ==  c ? void 0 : c.site)  ||  "",
        biz: l  ||  "sjj",
        domain: s
    }
},
e.getVaildator = function() {

    return [{

            field: "userInfo.biz",
            check: function(t) {

                return ["sjj",
                    "tpzz",
                    "global"].includes(t) ? {
                } : {

                error: "不在取值内"
            }
    }
},
{

    field: "userInfo.domain",
    check: function(t) {

        return /^[A-Za-z]*$/.test(t) ? {
        } : {

        error: "domain需为纯字母"
    }
}
}]
},
e.collecterName = "userInfo",
e
}(i.default);
e.default = s
}
