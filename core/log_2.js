/**
 * Module: Log
 * Original ID: 41861
 * Exports: LogObject, Logger, LogLevelEnum
 */

(e, t) => {

    "use strict";
    var o;
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.LogObject = t.Logger = t.LogLevelEnum = void 0,
function (e) {

    e.perf = "perf",
    e.debug = "debug",
    e.info = "info",
    e.warning = "warn",
    e.error = "error"
}(o = t.LogLevelEnum  ||  (t.LogLevelEnum = {
}));
const i = Object.freeze({

    [o.debug]: 1,
    [o.info]: 2,
    [o.warning]: 3,
    [o.error]: 4,
    [o.perf]: 2
}),
n = () => {

},
r = {

    log: n,
    assert: n,
    debug: n,
    error: n,
    info: n,
    time: n,
    timeEnd: n,
    warn: n
};
class a {

    constructor() {

        this.enabled = !0,
        this.level = i[o.info],
        this.loggerMap = new Map,
        this.addProcessor = e => {

            e  &&  (this.processors  ||  (this.processors = new Set), this.processors.add(e))
        },
    this.removeProcessor = e => {

        this.processors  &&  this.processors.delete(e)
    }
}
static setLevel(e) {

    const t = o[e];
    if (t) this.instance.level = i[t];
    else {

        const t = parseInt(e);
        Number.isInteger(t)  &&  (this.instance.level = t)
    }
}
static logger(e) {

    return this.instance.getLogObject(e)
}
static setDefaultConsole(e) {

    this.instance.console = e
}
static get console() {

    return this.instance.console  ||  r
}
getLogObject(e) {

    const t = this.loggerMap;
    e = e ? e + ".v2" : "default.Logger.v2";
    let o = t.get(e);
    return o  ||  (o = new s(e, this), t.set(o.category, o)),
    o
}
setCollector(e) {

    this.collector = e
}
}
t.Logger = a,
a.instance = new a;
class s {

    constructor(e, t) {

        this._logger = t,
        this._perfMap = new Map,
        this.category = e,
        this.silence = !1
    }
debug(e) {

    this._log(e, o.debug, !1)
}
info(e, t = !1) {

    this._log(e, o.info, t)
}
warning(e, t = !1) {

    this._log(e, o.warning, t)
}
error(e, t = !0, i) {

    e = e  &&  e.stack ? e.stack : JSON.stringify(e),
    this._log(e, o.error, !0, i)
}
assert(e, t, i) {

    var n;
    !e  &&  this._logger.collector  &&  this._logger.collector.addLog(o.error, "Assertion failed: " + t, this.category, !0, i),
    null   == =  (n = this._logger.console)  ||  void 0   == =  n  ||  n.assert(e, t, this.category)
}
_log(e, t, n = !1, r) {

    const {

        enabled: a,
        collector: s,
        processors: l
    } = this._logger;
if (!a) return;
if (t  ||  (t = o.debug), !n  &&  this._logger.level > i[t]) return;
let c = e;
l  &&  l.forEach((e => {

    c = e(c)
})),
s  &&  s.addLog(t, c, this.category, n, r),
!this.silence  &&  this._logger.console  &&  this._logger.console[t]  &&  this._logger.console[t](e)
}
time(e) {

    this._perfMap.size > 10 ? this.warning("The number of timers has exceeded the maximum limit", !1) : (void 0  ! ==   this._perfMap.get(e)  &&  this.warning(`Timer '${
        e
    }' already exists`, !1), this._perfMap.set(e, Date.now()))
}
timeEnd(e, t = !1) {

    const o = this._perfMap.get(e);
    if (void 0   == =  o) this.warning(`Timer '${
        e
    }' does not exist`, !1);
else {

    const i = {

        label: e,
        startTime: o,
        duration: Date.now() - o
    };
this._perfMap.delete(e),
this._logPerf(i, t)
}
}
_logPerf(e, t = !1) {

    const {

        enabled: o,
        collector: i
    } = this._logger;
o  &&  (i  &&  i.addPerfLog  &&  i.addPerfLog(e, this.category, t), !this.silence  &&  this._logger.console  &&  this._logger.console.info(e.label, e))
}
}
t.LogObject = s
}
