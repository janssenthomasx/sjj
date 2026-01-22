/**
 * Module: module_357154
 * Original ID: 357154
 */

(e, t, n) => {

    var r = n(283673).default;
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.useComposeRef = t.supportRef = t.supportNodeRef = t.getNodeRef = t.fillRef = t.composeRef = void 0;
var a = r(n(194243)),
o = n(304883),
i = n(15411),
l = r(n(311769)),
u = r(n(989899)),
c = Number(o.version.split(".")[0]),
s = t.fillRef = function(e, t) {

    "function"  ==  typeof e ? e(t) : "object"   == =  (0, a.default)(e)  &&  e  &&  "current" in e  &&  (e.current = t)
},
f = t.composeRef = function() {

    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    var r = t.filter(Boolean);
    return r.length  <=  1 ? r[0] : function(e) {

        t.forEach((function(t) {

            s(t, e)
        }))
}
},
d = (t.useComposeRef = function() {

    for (var e = arguments.length, t = new Array(e), n = 0; n < e; n++) t[n] = arguments[n];
    return (0, l.default)((function() {

        return f.apply(void 0, t)
    }), t, (function(e, t) {

    return e.length  ! ==   t.length  ||  e.every((function(e, n) {

        return e  ! ==   t[n]
    }))
}))
}, t.supportRef = function(e) {

var t, n;
if (!e) return !1;
if (p(e)  &&  c  >=  19) return !0;
var r = (0, i.isMemo)(e) ? e.type.type : e.type;
return !!("function"  !=  typeof r  ||  null  ! ==   (t = r.prototype)  &&  void 0  ! ==   t  &&  t.render  ||  r.$$typeof   == =  i.ForwardRef)  &&  !!("function"  !=  typeof e  ||  null  ! ==   (n = e.prototype)  &&  void 0  ! ==   n  &&  n.render  ||  e.$$typeof   == =  i.ForwardRef)
});

function p(e) {

    return (0, o.isValidElement)(e)  &&  !(0, u.default)(e)
}
t.supportNodeRef = function(e) {

    return p(e)  &&  d(e)
},
t.getNodeRef = function(e) {

    if (e  &&  p(e)) {

        var t = e;
        return t.props.propertyIsEnumerable("ref") ? t.props.ref : t.ref
    }
return null
}
}
