/**
 * Module: module_177384
 * Original ID: 177384
 */

(e, t, n) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    });
class o {

    static canOutput() {

        const e = n.g ? .HSApp ? .Config ? .ENV,
        t = "undefined"  !=  typeof process  &&  null  !=  process.versions  &&  null  !=  process.versions.node;
        return e  &&  "prod"  ! ==   e  &&  !t
    }
static _log(e, t) {

    const n = console[e];
    n  &&  o.canOutput()  &&  n(...t)
}
static log(...e) {

    this._log("log", e)
}
static info(...e) {

    this._log("info", e)
}
static warn(...e) {

    this._log("warn", e)
}
static error(...e) {

    this._log("error", e)
}
static table(...e) {

    this._log("table", e)
}
static group(...e) {

    this._log("group", e)
}
static groupEnd(...e) {

    this._log("groupEnd", e)
}
static time(...e) {

    this._log("time", e)
}
static timeEnd(...e) {

    this._log("timeEnd", e)
}
}
t.default = o
}
