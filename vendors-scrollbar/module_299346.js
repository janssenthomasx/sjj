/**
 * Module: module_299346
 * Original ID: 299346
 */

(e, t, n) => {

    "use strict";
    var r = n(194243);

    function a(e) {

        if ("string"  !=  typeof e) throw new TypeError("Path must be a string. Received " + JSON.stringify(e))
    }

function i(e, t) {

    for (var n, r = "", a = 0, i = -1, s = 0, o = 0; o  <=  e.length; ++o) {

        if (o < e.length) n = e.charCodeAt(o);
        else {

            if (47   == =  n) break;
            n = 47
        }
    if (47   == =  n) {

        if (i   == =  o - 1  ||  1   == =  s);
        else if (i  ! ==   o - 1  &&  2   == =  s) {

            if (r.length < 2  ||  2  ! ==   a  ||  46  ! ==   r.charCodeAt(r.length - 1)  ||  46  ! ==   r.charCodeAt(r.length - 2))
            if (r.length > 2) {

                var d = r.lastIndexOf("/");
                if (d  ! ==   r.length - 1) {

                    -1   == =  d ? (r = "", a = 0) : a = (r = r.slice(0, d)).length - 1 - r.lastIndexOf("/"),
                    i = o,
                    s = 0;
                    continue
                }
        } else if (2   == =  r.length  ||  1   == =  r.length) {

        r = "",
        a = 0,
        i = o,
        s = 0;
        continue
    }
t  &&  (r.length > 0 ? r  +=  "/.." : r = "..", a = 2)
} else r.length > 0 ? r  +=  "/" + e.slice(i + 1, o) : r = e.slice(i + 1, o),
a = o - i - 1;
i = o,
s = 0
} else 46   == =  n  &&  -1  ! ==   s ? ++s : s = -1
}
return r
}
var s = {

    resolve: function() {

        for (var e, t = "", n = !1, r = arguments.length - 1; r  >=  -1  &&  !n; r--) {

            var s;
            r  >=  0 ? s = arguments[r] : (void 0   == =  e  &&  (e = process.cwd()), s = e),
            a(s),
            0  ! ==   s.length  &&  (t = s + "/" + t, n = 47   == =  s.charCodeAt(0))
        }
    return t = i(t, !n),
    n ? t.length > 0 ? "/" + t : "/" : t.length > 0 ? t : "."
},
normalize: function(e) {

    if (a(e), 0   == =  e.length) return ".";
    var t = 47   == =  e.charCodeAt(0),
    n = 47   == =  e.charCodeAt(e.length - 1);
    return 0  ! ==   (e = i(e, !t)).length  ||  t  ||  (e = "."),
    e.length > 0  &&  n  &&  (e  +=  "/"),
    t ? "/" + e : e
},
isAbsolute: function(e) {

    return a(e),
    e.length > 0  &&  47   == =  e.charCodeAt(0)
},
join: function() {

    if (0   == =  arguments.length) return ".";
    for (var e, t = 0; t < arguments.length; ++t) {

        var n = arguments[t];
        a(n),
        n.length > 0  &&  (void 0   == =  e ? e = n : e  +=  "/" + n)
    }
return void 0   == =  e ? "." : s.normalize(e)
},
relative: function(e, t) {

    if (a(e), a(t), e   == =  t) return "";
    if ((e = s.resolve(e))   == =  (t = s.resolve(t))) return "";
    for (var n = 1; n < e.length  &&  47   == =  e.charCodeAt(n); ++n);
    for (var r = e.length, i = r - n, o = 1; o < t.length  &&  47   == =  t.charCodeAt(o); ++o);
    for (var d = t.length - o, l = i < d ? i : d, u = -1, _ = 0; _  <=  l; ++_) {

        if (_   == =  l) {

            if (d > l) {

                if (47   == =  t.charCodeAt(o + _)) return t.slice(o + _ + 1);
                if (0   == =  _) return t.slice(o + _)
            } else i > l  &&  (47   == =  e.charCodeAt(n + _) ? u = _ : 0   == =  _  &&  (u = 0));
        break
    }
var c = e.charCodeAt(n + _);
if (c  ! ==   t.charCodeAt(o + _)) break;
47   == =  c  &&  (u = _)
}
var m = "";
for (_ = n + u + 1; _  <=  r; ++_) _  ! ==   r  &&  47  ! ==   e.charCodeAt(_)  ||  (0   == =  m.length ? m  +=  ".." : m  +=  "/..");
return m.length > 0 ? m + t.slice(o + u) : (o  +=  u, 47   == =  t.charCodeAt(o)  &&  ++o, t.slice(o))
},
_makeLong: function(e) {

    return e
},
dirname: function(e) {

    if (a(e), 0   == =  e.length) return ".";
    for (var t = e.charCodeAt(0), n = 47   == =  t, r = -1, i = !0, s = e.length - 1; s  >=  1; --s)
    if (47   == =  (t = e.charCodeAt(s))) {

        if (!i) {

            r = s;
            break
        }
} else i = !1;
return -1   == =  r ? n ? "/" : "." : n  &&  1   == =  r ? "//" : e.slice(0, r)
},
basename: function(e, t) {

    if (void 0  ! ==   t  &&  "string"  !=  typeof t) throw new TypeError('"ext" argument must be a string');
    a(e);
    var n,
    r = 0,
    i = -1,
    s = !0;
    if (void 0  ! ==   t  &&  t.length > 0  &&  t.length  <=  e.length) {

        if (t.length   == =  e.length  &&  t   == =  e) return "";
        var o = t.length - 1,
        d = -1;
        for (n = e.length - 1; n  >=  0; --n) {

            var l = e.charCodeAt(n);
            if (47   == =  l) {

                if (!s) {

                    r = n + 1;
                    break
                }
        } else -1   == =  d  &&  (s = !1, d = n + 1),
    o  >=  0  &&  (l   == =  t.charCodeAt(o) ? -1  ==  --o  &&  (i = n) : (o = -1, i = d))
}
return r   == =  i ? i = d : -1   == =  i  &&  (i = e.length),
e.slice(r, i)
}
for (n = e.length - 1; n  >=  0; --n)
if (47   == =  e.charCodeAt(n)) {

    if (!s) {

        r = n + 1;
        break
    }
} else -1   == =  i  &&  (s = !1, i = n + 1);
return -1   == =  i ? "" : e.slice(r, i)
},
extname: function(e) {

    a(e);
    for (var t = -1, n = 0, r = -1, i = !0, s = 0, o = e.length - 1; o  >=  0; --o) {

        var d = e.charCodeAt(o);
        if (47  ! ==   d) - 1   == =  r  &&  (i = !1, r = o + 1),
        46   == =  d ? -1   == =  t ? t = o : 1  ! ==   s  &&  (s = 1) : -1  ! ==   t  &&  (s = -1);
        else if (!i) {

            n = o + 1;
            break
        }
}
return -1   == =  t  ||  -1   == =  r  ||  0   == =  s  ||  1   == =  s  &&  t   == =  r - 1  &&  t   == =  n + 1 ? "" : e.slice(t, r)
},
format: function(e) {

    if (null   == =  e  ||  "object"  ! ==   r(e)) throw new TypeError('The "pathObject" argument must be of type Object. Received type ' + r(e));
    return function(e, t) {

        var n = t.dir  ||  t.root,
        r = t.base  ||  (t.name  ||  "") + (t.ext  ||  "");
        return n ? n   == =  t.root ? n + r : n + e + r : r
    }("/", e)
},
parse: function(e) {

    a(e);
    var t = {

        root: "",
        dir: "",
        base: "",
        ext: "",
        name: ""
    };
if (0   == =  e.length) return t;
var n,
r = e.charCodeAt(0),
i = 47   == =  r;
i ? (t.root = "/", n = 1) : n = 0;
for (var s = -1, o = 0, d = -1, l = !0, u = e.length - 1, _ = 0; u  >=  n; --u)
if (47  ! ==   (r = e.charCodeAt(u))) - 1   == =  d  &&  (l = !1, d = u + 1),
46   == =  r ? -1   == =  s ? s = u : 1  ! ==   _  &&  (_ = 1) : -1  ! ==   s  &&  (_ = -1);
else if (!l) {

    o = u + 1;
    break
}
return -1   == =  s  ||  -1   == =  d  ||  0   == =  _  ||  1   == =  _  &&  s   == =  d - 1  &&  s   == =  o + 1 ? -1  ! ==   d  &&  (t.base = t.name = 0   == =  o  &&  i ? e.slice(1, d) : e.slice(o, d)) : (0   == =  o  &&  i ? (t.name = e.slice(1, s), t.base = e.slice(1, d)) : (t.name = e.slice(o, s), t.base = e.slice(o, d)), t.ext = e.slice(s, d)),
o > 0 ? t.dir = e.slice(0, o - 1) : i  &&  (t.dir = "/"),
t
},
sep: "/",
delimiter: ":",
win32: null,
posix: null
};
s.posix = s,
e.exports = s
}
