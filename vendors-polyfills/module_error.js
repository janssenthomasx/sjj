/**
 * Module: module_error
 * Original ID: error
 */

function(e, n) {

    if (!e) return r.warn("[retcode] invalid param e: " + e),
    this;
    1   == =  arguments.length ? ("string"  ==  typeof e  &&  (e = {

        message: e
    }, n = {
}), "object"  ==  typeof e  &&  (n = e = e.error  ||  e)) : ("string"  ==  typeof e  &&  (e = {

message: e
}), "object"  !=  typeof n  &&  (n = {
}));
var t = e.name  ||  "CustomError",
a = e.message  ||  "",
o = e.stack  ||  "";
n = n  ||  {
};
var i = "object"  ==  typeof location  &&  "string"  ==  typeof location.href  &&  location.href.substring(0, 500)  ||  "";
if (r.checkSDKError(a, n.filename)) {

    var l = /^Script error\.?$/,
    c = e.msg  ||  e.message;
    if (r.ignoreByRule(c, l)  ||  r.ignoreByRule(r.decode(c), l)) return this;
    var s = {

        msg: r.selfErrKey,
        err: {

            msg_raw: r.encode(e.msg  ||  e.message)
        }
};
return this._self("error", s, 1)
}
for (var u = {

    begin: Date.now(),
    cate: t,
    msg: a  &&  a.substring(0, 1e3),
    stack: o  &&  o.substring(0, 1e3),
    file: r.removeUrlSearch(n.filename  ||  ""),
    line: n.lineno  ||  "",
    col: n.colno  ||  "",
    err: {

        msg_raw: r.encode(a),
        stack_raw: r.encode(o)
    },
dl: i
}, d = ["tag", "c1", "c2", "c3"], f = 0; f < d.length; f++) {

var p = d[f];
n[p]  &&  (u[p] = n[p])
}
var m = (this.getConfig("ignore")  ||  {
}).ignoreErrors;
return r.ignoreByRule(u.msg, m)  ||  r.ignoreByRule(r.decode(u.msg), m) ? this : (this.beforeSend  &&  this.beforeSend("error", u), this._lg("error", u, 1))
}
