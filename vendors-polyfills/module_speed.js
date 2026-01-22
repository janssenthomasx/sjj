/**
 * Module: module_speed
 * Original ID: speed
 */

function(e, n, t) {

    var a = this,
    o = this.getConfig("startTime")  ||  this._startTime;
    return /^s(\d|1[0])$/.test(e) ? (n = "number"  !=  typeof n ? Date.now() - o : n  >=  o ? n - o : n, a.speedCache = a.speedCache  ||  {
    }, a.speedCache[e] = n, a.speedCache.begin = o, clearTimeout(a.speedTimmer), a.speedTimmer = setTimeout((function() {

    t  ||  (a.speedCache.page = a.getPage(!0)), a._lg("speed", a.speedCache), a.speedCache = null
}), 5e3), a) : (r.warn("[retcode] invalid point: " + e), a)
}
