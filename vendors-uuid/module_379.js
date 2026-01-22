/**
 * Module: module_379
 * Original ID: 379
 */

function(t, e, n) {

    "use strict";
    var o = this  &&  this.__read  ||  function(t, e) {

        var n = "function"  ==  typeof Symbol  &&  t[Symbol.iterator];
        if (!n) return t;
        var o,
        r,
        i = n.call(t),
        a = [];
        try {

            for (;
            (void 0   == =  e  ||  e-- > 0)  &&  !(o = i.next()).done;) a.push(o.value)
        } catch (t) {

        r = {

            error: t
        }
} finally {

try {

    o  &&  !o.done  &&  (n = i.return)  &&  n.call(i)
} finally {

if (r) throw r.error
}
}
return a
},
r = this  &&  this.__spreadArray  ||  function(t, e, n) {

    if (n  ||  2   == =  arguments.length)
    for (var o, r = 0, i = e.length; r < i; r++) !o  &&  r in e  ||  (o  ||  (o = Array.prototype.slice.call(e, 0, r)), o[r] = e[r]);
    return t.concat(o  ||  Array.prototype.slice.call(e))
};
Object.defineProperty(e, "__esModule", {

    value: !0
}),
e.LogCache = void 0;
var i = n(281),
a = n(100),
s = function() {

    function t(t, e) {

        var n = this;
        this.aliveTime = 6e5,
        this.isInitialized = !1,
        this.name = t,
        this.pageId = a.config.pageId,
        this.queue = [],
        this.sendQueue = [],
        this.storageIng = !1,
        this.isReSetStore = !1,
        this.unload = this.unload.bind(this),
        this.storage = new i.default("logger", {

            storageType: e  ||  i.StorageTypes.localforageStorage
        }),
    this.startLive(),
    setTimeout((function() {

        n.initLasterQueue()
    }), 1e3)
}
return t.prototype.startLive = function() {

    window.addEventListener("beforeunload", this.unload),
    window.localStorage.setItem("logger.".concat(a.config.pageId), JSON.stringify({

        time: Date.now()
    })),
setInterval((function() {

    window.localStorage.setItem("logger.".concat(a.config.pageId), JSON.stringify({

        time: Date.now()
    }))
}), this.aliveTime)
},
t.prototype.unload = function() {

    window.localStorage.setItem("logger.".concat(a.config.pageId), JSON.stringify({

        time: 0
    })),
window.removeEventListener("beforeunload", this.unload)
},
Object.defineProperty(t.prototype, "key", {

    get: function() {

        return "".concat(this.name, "-").concat(this.pageId)
    },
enumerable: !1,
configurable: !0
}),
Object.defineProperty(t.prototype, "sendingKey", {

    get: function() {

        return "".concat(this.name, "-sending-").concat(this.pageId)
    },
enumerable: !1,
configurable: !0
}),
t.prototype.getLasterQuery = function(t) {

    var e = this;
    return this.storage.get(t).then((function(n) {

        return e.storage.clear(t).then((function() {

            return n
        })).catch((function() {

        return []
    }))
})).catch((function() {

return []
}))
},
t.prototype.initLasterQueue = function() {

    var t = this,
    e = Date.now();
    this.storage.keys().then((function(n) {

        var i = [];
        return n.forEach((function(n) {

            if (n  ! ==   "".concat(t.name, "-").concat(a.config.prePageId)  &&  n  ! ==   "".concat(t.name, "-sending-").concat(a.config.prePageId))
            for (var o = [t.name, "".concat(t.name, "-sending")], r = 0; r < o.length; r++) {

                var s = o[r];
                if (n.startsWith(s)) {

                    var l = n.replace(s + "-", ""),
                    c = window.localStorage.getItem("logger.".concat(l)),
                    u = c  &&  JSON.parse(c).time  ||  0;
                    e - u > 2 * t.aliveTime  &&  (i.push(t.getLasterQuery(n)), localStorage.removeItem("logger.".concat(l)));
                    break
                }
        } else i.push(t.getLasterQuery(n))
})), t.clearLasterAlive(e), Promise.all(i).then((function(e) {

var n = [];
e.forEach((function(t) {

    t  &&  (n = r(r([], o(n), !1), o(t), !1))
})), t.addItems(n, !0)
}))
})).finally((function() {

t.isInitialized = !0
}))
},
t.prototype.clearLasterAlive = function(t) {

    for (var e = window.localStorage.length, n = 0; n < e; n++) {

        var o = window.localStorage.key(n);
        if (null  ==  o ? void 0 : o.startsWith("logger.")) {

            var r = window.localStorage.getItem(o);
            r  &&  t - JSON.parse(r).time > 2 * this.aliveTime  &&  window.localStorage.removeItem(o)
        }
}
},
t.prototype.addItems = function(t, e) {

    void 0   == =  e  &&  (e = !1),
    this.queue = e ? r(r([], o(t), !1), o(this.queue), !1) : r(r([], o(this.queue), !1), o(t), !1),
    this.storageQueue()
},
t.prototype.setItems = function(t) {

    this.queue = t,
    this.storageQueue()
},
t.prototype.clearItems = function() {

    this.queue = [],
    this.storageQueue()
},
t.prototype.moveItemsToSend = function(t) {

    var e = this;
    return this.sendQueue.length  >=  t ? Promise.resolve(this.sendQueue) : (t  -=  this.sendQueue.length, this.sendQueue = r(r([], o(this.sendQueue), !1), o(this.queue.splice(0, t)), !1), this.storageQueue(), this.storage.set(this.sendingKey, this.sendQueue).catch((function() {
    })).then((function() {

    return e.sendQueue
})))
},
t.prototype.clearSendingQueue = function() {

    return this.sendQueue = [],
    this.storage.clear(this.sendingKey)
},
t.prototype.storageQueue = function() {

    var t = this;
    this.storageIng ? this.isReSetStore = !0 : (this.storageIng = !0, (this.queue.length ? this.storage.set(this.key, this.queue) : this.storage.clear(this.key)).catch((function() {
    })).finally((function() {

    t.storageIng = !1, t.isReSetStore  &&  (t.isReSetStore = !1, t.storageQueue())
})))
},
t
}();
e.LogCache = s
}
