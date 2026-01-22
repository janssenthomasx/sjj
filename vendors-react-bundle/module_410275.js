/**
 * Module: module_410275
 * Original ID: 410275
 */

(e, t, r) => {

    "use strict";
    var n = r(283673);
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.useHomestylerTop = t.default = void 0;
var i = n(r(194243)),
o = n(r(751224)),
a = n(r(332541)),
s = n(r(796219)),
u = n(r(403908)),
c = n(r(849680)),
l = n(r(477592)),
p = n(r(479743)),
f = n(r(587071)),
d = n(r(837338)),
h = window.location.search  ||  "",
m = t.useHomestylerTop = h.includes("useHomestylerTop"),
_ = m ? c.default : u.default;
m  ||  _.middlewares.push(d.default);
t.default = function() {

    function e(t) {

        var r = t.config;
        e.setConfig(r)
    }
e.setConfig = function(e) {

    var t = (0, a.default)({
    }, {

    prefix: "h5api",
    subDomain: "m",
    mainDomain: "taobao.com"
}, e);
Object.entries(t).forEach((function(e) {

    var t = e[0],
    r = e[1];
    _.config[t] = r
}))
};
var t = e.prototype;
return t.sendMtopBefore = function(e) {

    e.ext_headers  &&  (e.ext_headers.lang = l.default.get("siteLocale"))
},
t.sendMtopAfter = function(e) {

    e.params,
    e.opts,
    e.begin;
    var t = e.res;
    return null  ==  t ? void 0 : t.data
},
t.sendMtopErrorHandler = function(e) {

    var t,
    r,
    n,
    i = e.params,
    o = (e.opts, e.begin, e.res);
    if (null  !=  i  &&  i.needLogin  &&  (null  !=  o  &&  null  ! ==   (t = o.ret)  &&  void 0  ! ==   t  &&  null  ! ==   (r = t[0])  &&  void 0  ! ==   r  &&  r.includes("FAIL_SYS_SESSION_EXPIRED")  ||  100310004   == =  (null  ==  o  ||  null   == =  (n = o.data)  ||  void 0   == =  n ? void 0 : n.code))) return function(e) {

        var t = new CustomEvent("newtWorkMsg", {

            detail: {

                type: "login",
                msg: "FAIL_SYS_SESSION_EXPIRED",
                URL: e.api
            }
    });
globalThis.dispatchEvent(t)
}(i),
o;
return o
},
t.processEmoji = function(e) {

    return "object"   == =  (0, i.default)(e)  &&  (e = JSON.stringify(e)),
    "string"  ==  typeof e ? e.replace(/([\ud83a-\ud83f][\u0000-\uffff])/g, (function(e) {

        return "\\u" + e.charCodeAt(0).toString(16) + "\\u" + e.charCodeAt(1).toString(16)
    })) : e
},
t.sendMtop = function(e) {

    var t = this,
    r = e.url,
    n = void 0   == =  r ? "" : r,
    i = e.method,
    u = void 0   == =  i ? "get" : i,
    c = e.data,
    l = void 0   == =  c ? {
    } : c,
d = e.opts,
h = void 0   == =  d ? {
} : d,
y = e.requestOptions;
if (!l.clientInfo) {

    var b = {

        platform: p.default.getModelState("comment").platform,
        language: f.default.language
    };
l = (0, a.default)({
}, l, {

clientInfo: JSON.stringify(b)
})
}
l.platformSystem  ||  (l = (0, a.default)({
}, l, {

platformSystem: p.default.getModelState("comment").platform
})),
null  !=  y  &&  y.processEmoji  &&  (l = this.processEmoji(l));
var g = (0, a.default)({

    v: "1.0",
    ecode: 0,
    dataType: "json",
    timeout: 8e3,
    api: n,
    type: u,
    data: l,
    appKey: "24770048",
    ext_headers: {
    }
}, h);
return m  &&  (g.H5Request = !0),
this.sendMtopBefore(g),
new Promise((function(e, r) {

    var n = Date.now();
    try {

        var i = function() {

            var r = (0, o.default)(s.default.mark((function r(i) {

                var o, a;
                return s.default.wrap((function(r) {

                    for (;;) switch (r.prev = r.next) {

                        case 0:
                        a = null   == =  (o = t.sendMtopAfter)  ||  void 0   == =  o ? void 0 : o.call(t, {

                            params: g,
                            opts: h,
                            begin: n,
                            res: i
                        }), e(a), console.warn(a);
                    case 1:
                    case "end":
                    return r.stop()
                }
        }), r)
})));
return function(e) {

    return r.apply(this, arguments)
}
}(),
a = function() {

    var r = (0, o.default)(s.default.mark((function r(i) {

        var o, a;
        return s.default.wrap((function(r) {

            for (;;) switch (r.prev = r.next) {

                case 0:
                a = null   == =  (o = t.sendMtopErrorHandler)  ||  void 0   == =  o ? void 0 : o.call(t, {

                    params: g,
                    opts: h,
                    begin: n,
                    res: i
                }), e(a);
            case 1:
            case "end":
            return r.stop()
        }
}), r)
})));
return function(e) {

    return r.apply(this, arguments)
}
}();
_.request(g, i, a)
} catch (e) {

r(e)
}
}))
},
e
}()
}
