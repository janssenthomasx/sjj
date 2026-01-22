/**
 * Module: a
 * Original ID: 9
 * Exports: a
 */

function(e, t, n) {

    "use strict";
    n.d(t, "a", (function() {

        return a
    }
));
var r = n(4)
,
i = n(18);
const a = {

    addGetterSetter(e, t, n, r, i) {

        a.addGetter(e, t, n),
        a.addSetter(e, t, r, i),
        a.addOverloadedGetterSetter(e, t)
    },
addGetter(e, t, n) {

    var i = "get" + r.Util._capitalize(t);
    e.prototype[i] = e.prototype[i]  ||  function() {

        var e = this.attrs[t];
        return void 0   == =  e ? n : e
    }
},
addSetter(e, t, n, i) {

    var a = "set" + r.Util._capitalize(t);
    e.prototype[a]  ||  a.overWriteSetter(e, t, n, i)
},
overWriteSetter(e, t, n, i) {

    var a = "set" + r.Util._capitalize(t);
    e.prototype[a] = function(e) {

        return n  &&  null  !=  e  &&  (e = n.call(this, e, t)),
        this._setAttr(t, e),
        i  &&  i.call(this),
        this
    }
},
addComponentsGetterSetter(e, t, n, a, s) {

    var l,
    h,
    c = n.length,
    u = r.Util._capitalize,
    p = "get" + u(t),
    d = "set" + u(t);
    e.prototype[p] = function() {

        var e = {
        };
    for (l = 0; l < c; l++)
    e[h = n[l]] = this.getAttr(t + u(h));
    return e
}
;
var f = Object(i.b)(n);
e.prototype[d] = function(e) {

    var n,
    r = this.attrs[t];
    for (n in a  &&  (e = a.call(this, e)),
    f  &&  f.call(this, e, t),
    e)
    e.hasOwnProperty(n)  &&  this._setAttr(t + u(n), e[n]);
    return this._fireChangeEvent(t, r, e),
    s  &&  s.call(this),
    this
}
,
a.addOverloadedGetterSetter(e, t)
},
addOverloadedGetterSetter(e, t) {

    var n = r.Util._capitalize(t)
    ,
    i = "set" + n
    ,
    a = "get" + n;
    e.prototype[t] = function() {

        return arguments.length ? (this[i](arguments[0]),
        this) : this[a]()
    }
},
addDeprecatedGetterSetter(e, t, n, i) {

    r.Util.error("Adding deprecated " + t);
    var a = "get" + r.Util._capitalize(t)
    ,
    s = t + " property is deprecated and will be removed soon. Look at Konva change log for more information.";
    e.prototype[a] = function() {

        r.Util.error(s);
        var e = this.attrs[t];
        return void 0   == =  e ? n : e
    }
,
a.addSetter(e, t, i, (function() {

    r.Util.error(s)
}
)),
a.addOverloadedGetterSetter(e, t)
},
backCompat(e, t) {

    r.Util.each(t, (function(t, n) {

        var i = e.prototype[n]
        , a = "get" + r.Util._capitalize(t)
        , a = "set" + r.Util._capitalize(t);
        function s() {

            i.apply(this, arguments),
            r.Util.error('"' + t + '" method is deprecated and will be removed soon. Use ""' + n + '" instead.')
        }
    e.prototype[t] = s,
    e.prototype[a] = s,
    e.prototype[a] = s
}
))
},
afterSetFilter() {

    this._filterUpToDate = !1
}
}
}
