/**
 * Module: module_595956
 * Original ID: 595956
 */

e => {

    Date.now = Date.now  ||  function() {

        return (new Date).getTime()
    };
var n = Date.now(),
t = function() {
},
r = {

    noop: t,
    warn: function() {

        var e = "object"  ==  typeof console ? console.warn : t;
        try {

            var n = {

                warn: e
            };
        n.warn.call(n)
    } catch (e) {

    return t
}
return e
}(),
key: "__bl",
selfErrKey: "ARMS_SDK_ERROR",
selfErrPage: "ARMSSDK",
win: "object"  ==  typeof window  &&  window.document ? window : void 0,
regionMap: {

    cn: "https://arms-retcode.aliyuncs.com/r.png?",
    sg: "https://arms-retcode-sg.aliyuncs.com/r.png?",
    sg_2: "https://retcode-sg-lazada.arms.aliyuncs.com/r.png?",
    daily: "http://arms-retcode-daily.alibaba.net/r.png?",
    daily_2: "https://arms-retcode-daily.alibaba.net/r.png?",
    us: "https://retcode-us-west-1.arms.aliyuncs.com/r.png?",
    tw: "https://arms-retcode.orientalgame.com.tw/r.png?",
    tw_sg: "https://arms-retcode-sg.orientalgame.com.tw/r.png?",
    hz_finance: "https://arms-retcode-hz-finance.aliyuncs.com/r.png?"
},
defaultImgUrl: "https://arms-retcode.aliyuncs.com/r.png?",
createObject: function(e) {

    if (Object.create) return Object.create(e);
    var n = function() {
    };
return n.prototype = e,
new n
},
each: function(e, n) {

    var t = 0,
    r = e.length;
    if (this.T(e, "Array"))
    for (; t < r  &&  !1  ! ==   n.call(e[t], e[t], t); t++);
    else
    for (t in e)
    if (!1   == =  n.call(e[t], e[t], t)) break;
    return e
},
safetyCall: function(e, n, t) {

    if ("function"  !=  typeof e) return t;
    try {

        return e.apply(this, n)
    } catch (e) {

    return t
}
},
T: function(e, n) {

    var t = Object.prototype.toString.call(e).substring(8).replace("]", "");
return n ? t   == =  n : t
},
filterByRule: function(e, n) {

    if (!e) return "";
    if (!n) return e;
    var t = this,
    r = t.T(n);
    return "Function"   == =  r ? t.safetyCall(n, [e], e) : "Array"   == =  r ? (this.each(n, (function(n) {

        e = t.filterByRule(e, n)
    })), e) : "Object"   == =  r ? e.replace(n.rule, n.target  ||  "") : e.replace(n, "")
},
ignoreByRule: function(e, n) {

    if (!e  ||  !n) return !1;
    if ((this.isString(n)  ||  n.source  ||  "Function"   == =  this.T(n))  &&  (n = [n]), !this.isArray(n)) return this.warn("[arms] invalid rules of ignore config, (list of) String/RegExp/Funcitons are available"),
    !1;
    for (var t, r = [], a = 0, o = n.length; a < o; a++)
    if (t = n[a], this.isString(t)) r.push(t.replace(/([.*+?^=!:${
        }()|\[\]\/\\])/g, "\\$1"));
else if (t  &&  t.source) r.push(t.source);
else if (t  &&  "Function"   == =  this.T(t)  &&  !0   == =  this.safetyCall(t, [e], !1)) return !0;
var i = new RegExp(r.join("|"), "i");
return !!(r.length  &&  i.test  &&  i.test(e))
},
J: function(e) {

    if (!e  ||  "string"  !=  typeof e) return e;
    var n = null;
    try {

        n = JSON.parse(e)
    } catch (e) {
}
return n
},
pick: function(e) {

    return 1   == =  e  ||  1   == =  Math.ceil(Math.random() * e)
},
verifyConfig: function(e) {

    if ("sample" in e) {

        var n = e.sample,
        t = n;
        n  &&  /^\d+(\.\d+)?%$/.test(n)  &&  (t = parseInt(100 / parseFloat(n))),
        0 < t  &&  1 > t  &&  (t = parseInt(1 / t)),
        t  >=  1  &&  t  <=  100 ? e.sample = t : delete e.sample
    }
return e
},
on: function(e, n, t, r, a) {

    return e.addEventListener ? (a = a  ||  !1, e.addEventListener(n, (function o(i) {

        r  &&  e.removeEventListener(n, o, a), t.call(this, i)
    }), a)) : e.attachEvent  &&  e.attachEvent("on" + n, (function a(o) {

    r  &&  e.detachEvent("on" + n, a), t.call(this, o)
})),
this
},
off: function(e, n, t) {

    return t ? (e.removeEventListener ? e.removeEventListener(n, t) : e.detachEvent  &&  e.detachEvent(n, t), this) : this
},
delay: function(e, n) {

    return -1   == =  n ? (e(), null) : setTimeout(e, n  ||  0)
},
ext: function(e) {

    for (var n = 1, t = arguments.length; n < t; n++) {

        var r = arguments[n];
        for (var a in r) Object.prototype.hasOwnProperty.call(r, a)  &&  (e[a] = r[a])
    }
return e
},
sub: function(e, n) {

    var t = {
    };
return this.each(e, (function(e, r) {

    -1  ! ==   n.indexOf(r)  &&  (t[r] = e)
})),
t
},
uu: function() {

    for (var e, n, t = 20, r = new Array(t), a = Date.now().toString(36).split(""); t-- > 0;) n = (e = 36 * Math.random() | 0).toString(36),
    r[t] = e % 3 ? n : n.toUpperCase();
    for (var o = 0; o < 8; o++) r.splice(3 * o + 2, 0, a[o]);
    return r.join("")
},
seq: function() {

    return (n++).toString(36)
},
decode: function(e) {

    try {

        e = decodeURIComponent(e)
    } catch (e) {
}
return e
},
encode: function(e, n) {

    try {

        e = n ? encodeURIComponent(e).replace(/\(/g, "%28").replace(/\)/g, "%29") : encodeURIComponent(e)
    } catch (e) {
}
return e
},
serialize: function(e) {

    e = e  ||  {
    };
var n = [];
for (var t in e) Object.prototype.hasOwnProperty.call(e, t)  &&  void 0  ! ==   e[t]  &&  n.push(t + "=" + this.encode(e[t], "msg"   == =  t));
return n.join("&")
},
checkAPI: function(e, n) {

    if (!e  ||  "string"  !=  typeof e) return !1;
    var t = /arms-retcode[\w-]*\.aliyuncs/.test(e);
    return !t  &&  n  &&  (t = /(\.png)|(\.gif)|(alicdn\.com)|(mmstat\.com)/.test(e)),
    !t
},
checkAutoError: function(e) {

    return !(!e  ||  !e.message  ||  /failed[\w\s]+fetch/i.test(e.message))
},
cutUrlSearch: function(e) {

    return e  &&  "string"  ==  typeof e ? e.replace(/^(https?:)?\/\//, "").replace(/\?.*$/, "") : ""
},
removeUrlSearch: function(e) {

    return e  &&  "string"  ==  typeof e ? e.replace(/\?.*$/, "") : ""
},
createFakeToString: function(e) {

    return function() {

        return e + "() {

            [native code]
        }"
}
},
checkSameOrigin: function(e, n) {

    if (!n  ||  !e) return !1;
    var t = "//" + n.split("/")[2];
    return e   == =  n  ||  e.slice(0, n.length + 1)   == =  n + "/"  ||  e   == =  t  ||  e.slice(0, t.length + 1)   == =  t + "/"  ||  !/^(\/\/|http:|https:).*/.test(e)
},
getRandIP: function() {

    for (var e = [], n = 0; n < 4; n++) {

        var t = Math.floor(256 * Math.random());
        e[n] = (t > 15 ? "" : "0") + t.toString(16)
    }
return e.join("").replace(/^0/, "1")
},
getSortNum: function(e) {

    return e ? (e  +=  1)  >=  1e3  &&  e  <=  9999 ? e : e < 1e3 ? e + 1e3 : e % 1e4 + 1e3 : 1e3
},
getRandNum: function(e) {

    return e  &&  "string"  ==  typeof e ? e.length < 5 ? this.getNum(5) : e.substring(e.length - 5) : this.getNum(5)
},
getNum: function(e) {

    for (var n = [], t = 0; t < e; t++) {

        var r = Math.floor(16 * Math.random());
        n[t] = r.toString(16)
    }
return n.join("")
},
getCurDomain: function() {

    return location  &&  location.hostname  ||  ""
},
parseFetchHeaders: function(e) {

    if (!e) return {
    };
var n = {
};
try {

    if ("function"  ==  typeof e.keys)
    for (var t = e.keys(), r = t.next(); !r.done;) {

        var a = r.value;
        n[a] = e.get(a),
        r = t.next()
    } else n = e
} catch (e) {

n = {
}
}
return n
},
parseXhrHeaders: function(e) {

    if (!e  &&  "string"  !=  typeof e) return {
    };
var n = {
};
try {

    n = e.split("\r\n").reduce((function(e, n) {

        var t = n.split(": ");
        return e[t[0]] = t[1], e
    }), {
})
} catch (e) {

n = {
}
}
return n
},
getQuerys: function(e) {

    if (!e) return "";
    var n = {
    },
t = [],
r = "",
a = "";
try {

    var o = [];
    if (e.indexOf("?")  >=  0  &&  (o = e.substring(e.indexOf("?") + 1, e.length).split("&")), o.length > 0)
    for (var i in o) r = (t = o[i].split("="))[0],
    a = t[1],
    n[r] = a
} catch (e) {

n = {
}
}
return n
},
getFetchSnapshot: function(e, n, t) {

    var r,
    a;
    try {

        var o = (e  &&  "string"  !=  typeof e[0] ? e[0].url : e[0])  ||  "",
        i = (e  &&  "string"  !=  typeof e[0] ? e[0] : e[1])  ||  {
        },
    l = "POST"   == =  i.method.toUpperCase() ? i.body : this.getQuerys(o);
    r = {

        originApi: o,
        method: i.method  ||  "unknown",
        params: l,
        response: n  ||  "",
        reqHeaders: this.parseFetchHeaders(i.headers  ||  null),
        resHeaders: this.parseFetchHeaders(t)
    },
a = "function"  ==  typeof encodeURIComponent  &&  JSON  &&  encodeURIComponent(JSON.stringify(r))  ||  "{
}"
} catch (e) {

a = "{
}"
}
return a
},
getXhrSnapshot: function(e, n, t) {

    if (!e  ||  !n  ||  !t) return {
    };
var r,
a;
try {

    var o = "";
    ""   == =  t.responseType  ||  "text"   == =  t.responseType ? o = t.responseText : "document"   == =  t.responseType  &&  (o = t.responseXML),
    r = {

        originApi: e,
        method: n,
        params: this.getQuerys(e),
        response: o,
        reqHeaders: {
        },
    resHeaders: this.parseXhrHeaders("function"  ==  typeof t.getAllResponseHeaders  &&  t.getAllResponseHeaders()  ||  "")
},
a = "function"  ==  typeof encodeURIComponent  &&  JSON  &&  encodeURIComponent(JSON.stringify(r))  ||  "{
}"
} catch (e) {

a = "{
}"
}
return a
},
isRobot: function() {

    var e = ["nuhk",
        "googlebot/",
        "googlebot-image",
        "yammybot",
        "openbot",
        "slurp",
        "msnbot",
        "ask jeeves/teoma",
        "ia_archiver",
        "baiduspider",
        "bingbot/",
        "adsbot"];
    if (!navigator  ||  "string"  !=  typeof navigator.userAgent) return !1;
    try {

        for (var n = navigator.userAgent.toLowerCase(), t = 0; t < e.length; t++) {

            var r = e[t];
            if (n.lastIndexOf(r)  >=  0) return !0
        }
} catch (e) {

this.warn("[arms] useragent parse error")
}
return !1
},
isFunction: function(e) {

    return "function"  ==  typeof e
},
isPlainObject: function(e) {

    return "[object Object]"   == =  Object.prototype.toString.call(e)
},
isString: function(e) {

    return "[object String]"   == =  Object.prototype.toString.call(e)
},
isArray: function(e) {

    return "[object Array]"   == =  Object.prototype.toString.call(e)
},
joinRegExp: function(e) {

    for (var n, t = [], r = 0, a = e.length; r < a; r++) n = e[r],
    this.isString(n) ? t.push(n.replace(/([.*+?^=!:${
        }()|\[\]\/\\])/g, "\\$1")) : n  &&  n.source  &&  t.push(n.source);
return new RegExp(t.join("|"), "i")
},
reWriteMethod: function(e, n, t) {

    if (null  ! ==   e) {

        var r = e[n];
        e[n] = t(r)
    }
},
checkSDKError: function(e, n) {

    return !(!e  &&  !n)  &&  (!!new RegExp(this.selfErrKey, "i").test(e)  ||  !!this.ignoreByRule(n, [/retcode.alicdn.com\/retcode\/bl.js/, /g.alicdn.com\/retcode\/cloud-sdk\/bl.js/, /laz-g-cdn.alicdn.com\/retcode\/cloud-sdk\/bl.js/, /local.taobao.com:8880\/build\/bl/]))
},
sdkError: function(e) {

    return {

        msg: e,
        message: this.selfErrKey
    }
},
dealParam: function(e, n, t) {

    var r = {
    };
try {

    r = this.isPlainObject(e) ? this.ext({

        key: e.key  ||  "default",
        val: e.val  ||  e.value  ||  t
    }, e, {

    begin: Date.now()
}) : {

key: e  ||  "default",
val: n  ||  t,
begin: Date.now()
}
} catch (e) {

this.warn("[retcode] baseLog error: " + e)
}
return r
}
};
e.exports = r
}
