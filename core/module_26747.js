/**
 * Module: module_26747
 * Original ID: 26747
 */

(e, t, o) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    });
const i = o(41861),
n = globalThis.log = (e, t, o, n) => {

    t  ||  (t = i.LogLevelEnum.debug),
    i.Logger.logger(o)[t](e, n)
};
n.debug = (e, t) => {

    n.logger(t).debug(e)
},
n.info = (e, t, o) => {

    n.logger(t).info(e, o)
},
n.warning = (e, t, o) => {

    n.logger(t).warning(e, o)
},
n.error = (e, t, o, i) => {

    n.logger(t).error(e, o, i)
},
n.time = (e, t) => {

    n.logger(t).time(e)
},
n.timeEnd = (e, t, o) => {

    n.logger(t).timeEnd(e, o)
},
n.dataAnalyse = e => {

},
n.logger = e => i.Logger.logger(e),
n.setCollector = e => {

    i.Logger.instance.setCollector(e)
},
n.registerProcessor = e => {

    i.Logger.instance.addProcessor(e)
},
n.unregisterProcessor = e => {

    i.Logger.instance.removeProcessor(e)
};
const r = globalThis.assert = (e, t, o, n) => {

    i.Logger.logger(o).assert(e, t, n)
};
r.error = (e, t) => {

    r(!1, e, t)
}
}
