/**
 * Module: module_8423
 * Original ID: 8423
 */

function(t, r, e) {

    t = e.nmd(t);
    /*! @source http://purl.eligrey.com/github/FileSaver.js/blob/master/FileSaver.js */
    var n = n  ||  "undefined"  !=  typeof navigator  &&  navigator.msSaveOrOpenBlob  &&  navigator.msSaveOrOpenBlob.bind(navigator)  ||  function(t) {

        "use strict";
        if ("undefined"  ==  typeof navigator  ||  !/MSIE [1-9]\./.test(navigator.userAgent)) {

            var r = t.document,
            e = function() {

                return t.URL  ||  t.webkitURL  ||  t
            },
        n = r.createElementNS("http://www.w3.org/1999/xhtml", "a"),
        i = !t.externalHost  &&  "download" in n,
        o = t.webkitRequestFileSystem,
        a = t.requestFileSystem  ||  o  ||  t.mozRequestFileSystem,
        s = function(r) {

            (t.setImmediate  ||  t.setTimeout)((function() {

                throw r
            }), 0)
    },
u = "application/octet-stream",
l = 0,
c = [],
h = function() {

    for (var t = c.length; t--;) {

        var r = c[t];
        "string"  ==  typeof r ? e().revokeObjectURL(r) : r.remove()
    }
c.length = 0
},
d = function(t, r, e) {

    for (var n = (r = [].concat(r)).length; n--;) {

        var i = t["on" + r[n]];
        if ("function"  ==  typeof i) try {

            i.call(t, e  ||  t)
        } catch (t) {

        s(t)
    }
}
},
v = function(s, h) {

    var v,
    p,
    f,
    m = this,
    g = s.type,
    x = !1,
    y = function() {

        var t = e().createObjectURL(s);
        return c.push(t),
        t
    },
w = function() {

    d(m, "writestart progress write writeend".split(" "))
},
b = function() {

    !x  &&  v  ||  (v = y()),
    p ? p.location.href = v : window.open(v, "_blank"),
    m.readyState = m.DONE,
    w()
},
_ = function(t) {

    return function() {

        if (m.readyState  ! ==   m.DONE) return t.apply(this, arguments)
    }
},
E = {

    create: !0,
    exclusive: !1
};
if (m.readyState = m.INIT, h  ||  (h = "download"), i) return v = y(),
n.href = v,
n.download = h,
function(e) {

    var n = r.createEvent("MouseEvents");
    n.initMouseEvent("click", !0, !1, t, 0, 0, 0, 0, 0, !1, !1, !1, !1, 0, null),
    e.dispatchEvent(n)
}(n),
m.readyState = m.DONE,
void w();
t.chrome  &&  g  &&  g  ! ==   u  &&  (f = s.slice  ||  s.webkitSlice, s = f.call(s, 0, s.size, u), x = !0),
o  &&  "download"  ! ==   h  &&  (h  +=  ".download"),
(g   == =  u  ||  o)  &&  (p = t),
a ? (l  +=  s.size, a(t.TEMPORARY, l, _((function(t) {

    t.root.getDirectory("saved", E, _((function(t) {

        var r = function() {

            t.getFile(h, E, _((function(t) {

                t.createWriter(_((function(r) {

                    r.onwriteend = function(r) {

                        p.location.href = t.toURL(), c.push(t), m.readyState = m.DONE, d(m, "writeend", r)
                    }, r.onerror = function() {

                    var t = r.error;
                    t.code  ! ==   t.ABORT_ERR  &&  b()
                }, "writestart progress write abort".split(" ").forEach((function(t) {

                r["on" + t] = m["on" + t]
            })), r.write(s), m.abort = function() {

            r.abort(), m.readyState = m.DONE
        }, m.readyState = m.WRITING
})), b)
})), b)
};
t.getFile(h, {

    create: !1
}, _((function(t) {

t.remove(), r()
})), _((function(t) {

t.code   == =  t.NOT_FOUND_ERR ? r() : b()
})))
})), b)
})), b)) : b()
},
p = v.prototype,
f = function(t, r) {

    return new v(t, r)
};
return p.abort = function() {

    var t = this;
    t.readyState = t.DONE,
    d(t, "abort")
},
p.readyState = p.INIT = 0,
p.WRITING = 1,
p.DONE = 2,
p.error = p.onwritestart = p.onprogress = p.onwrite = p.onabort = p.onerror = p.onwriteend = null,
t.addEventListener("unload", h, !1),
f.unload = function() {

    h(),
    t.removeEventListener("unload", h, !1)
},
f
}
}("undefined"  !=  typeof self  &&  self  ||  "undefined"  !=  typeof window  &&  window  ||  this.content),
i = window.define;
void 0   == =  i  &&  void 0  ! ==   window.almond  &&  "define" in window.almond  &&  (i = window.almond.define),
null  ! ==   t ? t.exports = n : null  !=  i  &&  null  !=  i.amd  &&  i("saveAs", [], (function() {

    return n
}))
}
