/**
 * Module: module_api
 * Original ID: api
 */

function(e, n, t, a, i, l, c, s, u, d, f, p) {

    if (!e) return r.warn("[retcode] api is null"),
    this;
    if (e = "string"  ==  typeof e ? {

        api: e,
        success: n,
        time: t,
        code: a,
        msg: i,
        begin: l,
        traceId: c,
        pv_id: s,
        apiSnapshot: u,
        domain: d,
        flag: p
    } : r.sub(e, o), !r.checkAPI(e.api, !0)) return this;
e.code = e.code  ||  "";
var m = e.msg  ||  "";
if (m = "string"  ==  typeof m ? m.substring(0, 1e3) : m, e.msg = m, e.success = e.success ? 1 : 0, e.time = +e.time, e.begin = e.begin, e.traceId = e.traceId  ||  "", e.pv_id = e.pv_id  ||  "", e.domain = e.domain  ||  "", e.flag = e.flag, e.dl = "object"  ==  typeof location  &&  "string"  ==  typeof location.href  &&  location.href.substring(0, 500)  ||  "", e.success ? e.apiSnapshot  &&  delete e.apiSnapshot : e.apiSnapshot = u, f  &&  (e.traceOrigin = f), !e.api  ||  isNaN(e.time)) return r.warn("[retcode] invalid time or api"),
this;
var h = (this.getConfig("ignore")  ||  {
}).ignoreApis;
return r.ignoreByRule(e.api, h)  ||  r.ignoreByRule(r.decode(e.api), h) ? this : (this.beforeSend  &&  this.beforeSend("api", e), this._lg("api", e, e.success  &&  this.getConfig("sample"), e.flag))
}
