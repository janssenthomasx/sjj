/**
 * Module: module_909
 * Original ID: 909
 */

function(t, e, n) {

    "use strict";
    var o = this  &&  this.__assign  ||  function() {

        return o = Object.assign  ||  function(t) {

            for (var e, n = 1, o = arguments.length; n < o; n++)
            for (var r in e = arguments[n]) Object.prototype.hasOwnProperty.call(e, r)  &&  (t[r] = e[r]);
            return t
        },
    o.apply(this, arguments)
};
Object.defineProperty(e, "__esModule", {

    value: !0
}),
e.createLogParamsCollecter = e.LogParamsCollecter = void 0;
var r = n(224),
i = function() {

    function t(t, e) {

        var n = (e = e  ||  {
        }).collecterConfig  ||  {
    };
this.getterMap = new Map,
this.collecterMap = new Map,
this.initGetter(n),
this.initCollecter(t, n)
}
return t.prototype.initGetter = function(t) {

    for (var e in this.getterMap = new Map, t) {

        var n = t[e];
        "object"  ==  typeof n  &&  n.getter  &&  this.getterMap.set(e, n.getter)
    }
},
t.prototype.initCollecter = function(t, e) {

    this.collecterMap = new Map;
    var n = o({
    }, r.default);
for (var i in e) !1  ! ==   (a = e[i]) ? a instanceof Function  &&  (n[i] = a) : delete n[i];
for (var i in n) {

    var a;
    (a = n[i]).prototype  &&  a.prototype.isCollecter  &&  (a = new a(t, e[i])),
    this.collecterMap.set(i, a)
}
},
t.prototype.registerCollecter = function(t, e) {

    this.collecterMap.set(t, e)
},
t.prototype.getLogParams = function(t, e, n) {

    var r = this,
    i = {
    };
return this.collecterMap.forEach((function(a, s) {

    var l = a.getLogParams ? a.getLogParams(t, e) : a(t, e, n),
    c = r.getterMap.get(s);
    c instanceof Function  &&  (c = c(t, e, n)), c  &&  (l = o(o({
    }, l), c)), a.dataExtend  ||  a.constructor.dataExtend ? i = Object.assign(i, l) : i[s] = l
})),
i
},
t
}();
e.LogParamsCollecter = i,
e.createLogParamsCollecter = function(t, e) {

    return new i(t, e)
}
}
