/**
 * Module: module_572236
 * Original ID: 572236
 */

(e, t) => {

    "use strict";
    Object.defineProperty(t, "__esModule", {

        value: !0
    }),
t.default = void 0;
t.default = [{

        getListenSignal: function(e) {

            return e  &&  e.logCollector  &&  e.logCollector.signalAddLog
        },
    listen: function(e) {

        var t,
        n = e.data,
        i = void 0   == =  n ? {
        } : n,
    a = i.message,
    r = i.category,
    o = i.options,
    s = function(e) {

        var t;
        if ("string"  ==  typeof e) {

            if (e.startsWith("Application crash at:")) return null;
            try {

                var n = JSON.parse(e);
                if (["DModel-Save", "Performance"].includes(n.category)) return null;
                t = n.info  ||  e
            } catch (n) {

            t = e
        }
} else t = e.info  ||  JSON.stringify(e);
return {

    actionType: t.substring(0, 200),
    errorStack: t
}
}(a);
return o ? [{

        name: (null  ==  o  ||  null   == =  (t = o.description)  ||  void 0   == =  t ? void 0 : t.substring(0, 200))  ||  "",
        params: {

            description: o.description,
            errorInfo: o.errorInfo,
            errorStack: o.errorStack,
            group: "customizeError",
            type: r
        }
}] : [{

name: (null  ==  s ? void 0 : s.actionType)  ||  "",
params: {

    description: "".concat(null  ==  s ? void 0 : s.actionType),
    errorInfo: {

        category: r,
        message: a
    },
errorStack: null  ==  s ? void 0 : s.errorStack,
group: "customizeError",
type: r
}
}]
}
}]
}
