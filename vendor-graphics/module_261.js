/**
 * Module: module_261
 * Original ID: 261
 */

(t, r, e) => {

    var n,
    i,
    o;
    e(426),
    i = [e(3837)],
    void 0   == =  (o = "function"  ==  typeof(n = function(t) {

        var r = /\+/g;

        function e(t) {

            return s.raw ? t : encodeURIComponent(t)
        }

    function n(t) {

        return s.raw ? t : decodeURIComponent(t)
    }

function i(t) {

    return e(s.json ? JSON.stringify(t) : String(t))
}

function o(t) {

    0   == =  t.indexOf('"')  &&  (t = t.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, "\\"));
    try {

        return t = decodeURIComponent(t.replace(r, " ")), s.json ? JSON.parse(t) : t
    } catch (t) {
}
}

function a(r, e) {

    var n = s.raw ? r : o(r);
    return t.isFunction(e) ? e(n) : n
}
var s = t.cookie = function(r, o, u) {

    if (void 0  ! ==   o  &&  !t.isFunction(o)) {

        if ("number"  ==  typeof(u = t.extend({
        }, s.defaults, u)).expires) {

        var l = u.expires,
        c = u.expires = new Date;
        c.setTime(+c + 864e5 * l)
    }
return document.cookie = [e(r), "=", i(o), u.expires ? ";
    expires=" + u.expires.toUTCString() : "", u.path ? ";
    path=" + u.path : "", u.domain ? ";
    domain=" + u.domain : "", u.secure ? ";
    secure" : ""].join("")
}
for (var h = r ? void 0 : {
}, d = document.cookie ? document.cookie.split("; ") : [], v = 0, p = d.length; v < p; v++) {

var f = d[v].split("="),
m = n(f.shift()),
g = f.join("=");
if (r  &&  r   == =  m) {

    h = a(g, o);
    break
}
r  ||  void 0   == =  (g = a(g))  ||  (h[m] = g)
}
return h
};
s.defaults = {
}, t.removeCookie = function(r, e) {

return void 0  ! ==   t.cookie(r)  &&  (t.cookie(r, "", t.extend({
}, e, {

expires: -1
})), !t.cookie(r))
}
}) ? n.apply(r, i) : n)  ||  (t.exports = o)
}
