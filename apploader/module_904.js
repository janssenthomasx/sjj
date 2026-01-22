/**
 * Module: module_904
 * Original ID: 904
 */

(e, n) => {

    Object.defineProperty(n, "__esModule", {

        value: !0
    }),
n.URLChecker = void 0;
var t = function() {

    function e() {

        this.urlWhitelist = [],
        this.protocolWhitelist = ["http:",
            "https:"]
    }
return e.prototype.addProtocolToWhitelist = function(e) {

    this.protocolWhitelist.push(e.endsWith(":") ? e : e + ":")
},
e.prototype.addURLWhitelist = function(e) {

    for (var n = 0, t = 0, o = e; t < o.length; t++) {

        var i = o[t],
        r = i[0],
        a = i[1];
        this.addSingleURLToWhitelist(r, a)  &&  (n  +=  1)
    }
return n
},
e.prototype.addSingleURLToWhitelist = function(e, n) {

    return void 0   == =  n  &&  (n = "matches"),
    ("matches"   == =  n  ||  "precise"   == =  n)  &&  (this.urlWhitelist.push([e, n]), !0)
},
e.prototype.getSafeURL = function(e, n) {

    var t,
    o = n  ||  this.urlWhitelist;
    try {

        t = new URL(e)
    } catch (e) {

    return null
}
if (!this.protocolWhitelist.includes(t.protocol)) return null;
for (var i = 0, r = o; i < r.length; i++) {

    var a = r[i];
    if (2   == =  a.length) {

        var s = a[0],
        l = a[1];
        if ("precise"   == =  l) {

            if (s   == =  t.hostname) return e
        } else if ("matches"   == =  l  &&  (t.hostname.endsWith("." + s)  ||  t.hostname   == =  s)) return e
}
}
return null
},
e
}();
n.URLChecker = t
}
